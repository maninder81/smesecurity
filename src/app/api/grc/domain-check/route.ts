import { NextRequest, NextResponse } from "next/server";
import dns from "dns/promises";
import https from "https";
import type { CheckItem, DomainCheckResult } from "@/lib/grc/types";

export const dynamic = "force-dynamic";

// ── Helpers ───────────────────────────────────────────────────────

function pass(message: string, detail?: string): CheckItem {
  return { status: "pass", message, detail };
}
function fail(message: string, detail?: string): CheckItem {
  return { status: "fail", message, detail };
}
function warn(message: string, detail?: string): CheckItem {
  return { status: "warn", message, detail };
}
function unknown(message: string): CheckItem {
  return { status: "unknown", message };
}

// ── DNS helpers ───────────────────────────────────────────────────

async function getTxtRecords(name: string): Promise<string[]> {
  try {
    const records = await dns.resolveTxt(name);
    return records.flat();
  } catch {
    return [];
  }
}

async function getMxRecords(domain: string): Promise<{ exchange: string; priority: number }[]> {
  try {
    return await dns.resolveMx(domain);
  } catch {
    return [];
  }
}

// ── SPF check ─────────────────────────────────────────────────────

async function checkSpf(domain: string): Promise<CheckItem> {
  try {
    const txts = await getTxtRecords(domain);
    const spfRecords = txts.filter((t) => t.startsWith("v=spf1"));
    if (spfRecords.length === 0) {
      return fail("No SPF record found", "Add a TXT record starting with v=spf1 to authorize your mail senders");
    }
    if (spfRecords.length > 1) {
      return warn("Multiple SPF records found — only one is allowed", spfRecords.join(" | "));
    }
    const spf = spfRecords[0];
    if (spf.includes("-all")) return pass("SPF record present with hard fail (-all)", spf);
    if (spf.includes("~all")) return warn("SPF uses softfail (~all) — consider upgrading to -all", spf);
    if (spf.includes("+all")) return fail("SPF allows any sender (+all) — this is insecure", spf);
    return pass("SPF record found", spf);
  } catch {
    return unknown("SPF lookup failed");
  }
}

// ── DMARC check ───────────────────────────────────────────────────

async function checkDmarc(domain: string): Promise<CheckItem> {
  try {
    const txts = await getTxtRecords(`_dmarc.${domain}`);
    const dmarcRecords = txts.filter((t) => t.startsWith("v=DMARC1"));
    if (dmarcRecords.length === 0) {
      return fail("No DMARC record found", "Add a TXT record at _dmarc." + domain);
    }
    const dmarc = dmarcRecords[0];
    if (dmarc.includes("p=reject")) return pass("DMARC policy is reject (strongest)", dmarc);
    if (dmarc.includes("p=quarantine")) return warn("DMARC policy is quarantine — consider upgrading to reject", dmarc);
    if (dmarc.includes("p=none")) return warn("DMARC policy is none (monitoring only) — no enforcement active", dmarc);
    return pass("DMARC record found", dmarc);
  } catch {
    return unknown("DMARC lookup failed");
  }
}

// ── MX check ─────────────────────────────────────────────────────

async function checkMx(domain: string): Promise<CheckItem> {
  try {
    const records = await getMxRecords(domain);
    if (records.length === 0) return warn("No MX records found — domain may not send/receive email");
    const exchanges = records.map((r) => `${r.exchange} (priority ${r.priority})`).join(", ");
    return pass(`${records.length} MX record${records.length > 1 ? "s" : ""} found`, exchanges);
  } catch {
    return unknown("MX lookup failed");
  }
}

// ── DNSSEC check ─────────────────────────────────────────────────

async function checkDnssec(domain: string): Promise<CheckItem> {
  try {
    // Check for DS record at parent (simplified)
    const ds = await dns.resolve(domain, "DS" as Parameters<typeof dns.resolve>[1]).catch(() => null);
    if (ds && Array.isArray(ds) && ds.length > 0) return pass("DNSSEC appears to be enabled");
    // Check SOA as fallback
    const soa = await dns.resolveSoa(domain).catch(() => null);
    if (soa) return warn("DNSSEC status uncertain — DS records not detected", "Consider enabling DNSSEC with your DNS provider");
    return unknown("DNSSEC check inconclusive");
  } catch {
    return warn("DNSSEC not detected", "Contact your DNS provider to enable DNSSEC");
  }
}

// ── HTTPS / SSL check ─────────────────────────────────────────────

function checkHttps(domain: string): Promise<{ https: CheckItem; ssl_valid: CheckItem; ssl_expiry_days: number | null }> {
  return new Promise((resolve) => {
    const timeout = setTimeout(() => {
      resolve({
        https: warn("HTTPS check timed out"),
        ssl_valid: unknown("SSL check timed out"),
        ssl_expiry_days: null,
      });
    }, 8000);

    const req = https.request(
      { hostname: domain, port: 443, path: "/", method: "HEAD", timeout: 7000 },
      (res) => {
        clearTimeout(timeout);
        const cert = (res.socket as import("tls").TLSSocket).getPeerCertificate?.();
        let ssl_valid: CheckItem = unknown("SSL certificate info unavailable");
        let ssl_expiry_days: number | null = null;

        if (cert && cert.valid_to) {
          const expiry = new Date(cert.valid_to);
          const daysLeft = Math.floor((expiry.getTime() - Date.now()) / 86400000);
          ssl_expiry_days = daysLeft;
          if (daysLeft < 0) {
            ssl_valid = fail(`SSL certificate expired ${Math.abs(daysLeft)} days ago`);
          } else if (daysLeft < 14) {
            ssl_valid = fail(`SSL certificate expires in ${daysLeft} days — renew urgently`);
          } else if (daysLeft < 30) {
            ssl_valid = warn(`SSL certificate expires in ${daysLeft} days`, `Expires ${expiry.toDateString()}`);
          } else {
            ssl_valid = pass(`SSL certificate valid for ${daysLeft} more days`, `Expires ${expiry.toDateString()}`);
          }
        }

        resolve({
          https: pass(`HTTPS reachable (HTTP ${res.statusCode})`),
          ssl_valid,
          ssl_expiry_days,
        });
      }
    );

    req.on("error", (err) => {
      clearTimeout(timeout);
      const msg = err.message.includes("certificate") ? "SSL certificate error" : "HTTPS not reachable";
      resolve({
        https: fail(msg, err.message),
        ssl_valid: fail("SSL verification failed", err.message),
        ssl_expiry_days: null,
      });
    });

    req.end();
  });
}

// ── Grade calculation ─────────────────────────────────────────────

function computeGrade(checks: CheckItem[]): DomainCheckResult["overall_grade"] {
  const passes = checks.filter((c) => c.status === "pass").length;
  const fails = checks.filter((c) => c.status === "fail").length;
  const pct = passes / checks.length;
  if (fails >= 3) return "F";
  if (fails >= 2) return "D";
  if (pct >= 0.85) return "A";
  if (pct >= 0.70) return "B";
  if (pct >= 0.50) return "C";
  return "D";
}

// ── Route handler ─────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const domain = req.nextUrl.searchParams.get("domain")?.trim().toLowerCase().replace(/^https?:\/\//, "").split("/")[0];

  if (!domain || !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain)) {
    return NextResponse.json({ error: "Invalid domain" }, { status: 400 });
  }

  try {
    const [spf, dmarc, mx, dnssec, httpsResult] = await Promise.all([
      checkSpf(domain),
      checkDmarc(domain),
      checkMx(domain),
      checkDnssec(domain),
      checkHttps(domain),
    ]);

    const { https: httpsCheck, ssl_valid, ssl_expiry_days } = httpsResult;
    const allChecks = [spf, dmarc, mx, httpsCheck, ssl_valid, dnssec];
    const pass_count = allChecks.filter((c) => c.status === "pass").length;

    const result: DomainCheckResult = {
      domain,
      checked_at: new Date().toISOString(),
      spf,
      dmarc,
      mx,
      https: httpsCheck,
      ssl_valid,
      ssl_expiry_days,
      dnssec,
      overall_grade: computeGrade(allChecks),
      pass_count,
      total_checks: allChecks.length,
    };

    return NextResponse.json(result);
  } catch (err) {
    console.error("Domain check error:", err);
    return NextResponse.json({ error: "Domain check failed" }, { status: 500 });
  }
}

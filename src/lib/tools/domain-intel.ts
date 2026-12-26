/**
 * Domain Intelligence Report — Tool 12.
 * Aggregates WHOIS, DNS, subdomains, SPF/DMARC, and tech stack.
 */

import * as dns from "dns/promises";
import { SCANNER_USER_AGENT, makeFindingId, normaliseDomain } from "./scan-utils";
import type { Finding } from "./scan-utils";
import { lookupTxt } from "./probe";
import { fetchSubdomains, type Subdomain } from "./crtsh-client";

// ── Types ────────────────────────────────────────────────────────────────────

export interface WhoisData {
  registrar: string | null;
  registered: string | null;
  expires: string | null;
  updated: string | null;
  registrant: string | null;
  nameservers: string[];
}

export interface DomainIntelResult {
  domain: string;
  whois: WhoisData | null;
  dns: {
    a: string[];
    mx: string[];
    ns: string[];
    txt: string[];
  };
  subdomains: Subdomain[];
  /** False when the subdomain lookup failed, so an empty list proves nothing */
  subdomainsChecked: boolean;
  hasSPF: boolean;
  hasDMARC: boolean;
  findings: Finding[];
}

const CATEGORY = "Domain Intelligence";

// ── Helpers ──────────────────────────────────────────────────────────────────

async function safeDns<T>(fn: () => Promise<T>): Promise<T | null> {
  try { return await fn(); } catch { return null; }
}

// ── RDAP WHOIS ───────────────────────────────────────────────────────────────

async function fetchWhois(domain: string): Promise<WhoisData | null> {
  try {
    const response = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`, {
      headers: { "User-Agent": SCANNER_USER_AGENT, Accept: "application/json" },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return null;

    const data = await response.json() as Record<string, unknown>;

    // Extract events
    const events = (data.events as Array<{ eventAction: string; eventDate: string }> | undefined) ?? [];
    const registered = events.find((e) => e.eventAction === "registration")?.eventDate ?? null;
    const expires = events.find((e) => e.eventAction === "expiration")?.eventDate ?? null;
    const updated = events.find((e) => e.eventAction === "last changed")?.eventDate ?? null;

    // Extract nameservers
    const nsArray = (data.nameservers as Array<{ ldhName: string }> | undefined) ?? [];
    const nameservers = nsArray.map((n) => n.ldhName?.toLowerCase() ?? "");

    // Extract registrar
    const entities = (data.entities as Array<{
      roles: string[];
      vcardArray?: unknown[];
    }> | undefined) ?? [];
    const registrar = entities.find((e) => e.roles?.includes("registrar"));
    let registrarName: string | null = null;
    if (registrar?.vcardArray) {
      const vcard = registrar.vcardArray as unknown[][];
      const vcardItems = vcard[1] as [string, unknown, string, string][] | undefined;
      const fn = vcardItems?.find?.((item) => item[0] === "fn");
      registrarName = (fn?.[3] as string | undefined) ?? null;
    }

    return {
      registrar: registrarName,
      registered,
      expires,
      updated,
      registrant: null, // RDAP often redacts this
      nameservers,
    };
  } catch {
    return null;
  }
}

// ── Domain expiry check ───────────────────────────────────────────────────────

function checkDomainExpiry(expires: string | null, findings: Finding[]) {
  if (!expires) return;

  const expiryDate = new Date(expires);
  const now = new Date();
  const daysRemaining = Math.floor((expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (daysRemaining < 0) {
    findings.push({
      id: makeFindingId("domain"),
      title: "Domain has expired!",
      severity: "critical",
      category: CATEGORY,
      description: "This domain has expired. It is at risk of being registered by someone else, which could lead to brand hijacking, phishing attacks, and loss of business continuity.",
      technical_detail: `Domain expiry date: ${expires}`,
      remediation: "Renew the domain immediately through your registrar. Enable auto-renewal to prevent future expiry.",
      evidence: `Domain expired on: ${new Date(expires).toLocaleDateString()}`,
      grc_control_codes: ["CIS-09"],
    });
  } else if (daysRemaining < 30) {
    findings.push({
      id: makeFindingId("domain"),
      title: `Domain expires in ${daysRemaining} day${daysRemaining === 1 ? "" : "s"}`,
      severity: "high",
      category: CATEGORY,
      description: `This domain expires in ${daysRemaining} days. Failure to renew will cause all services (website, email) to go offline.`,
      technical_detail: `Domain expiry date: ${expires}`,
      remediation: "Renew the domain now and enable auto-renewal to prevent accidental expiry.",
      evidence: `Domain expires: ${new Date(expires).toLocaleDateString()} (${daysRemaining} days)`,
      grc_control_codes: ["CIS-09"],
    });
  } else if (daysRemaining < 90) {
    findings.push({
      id: makeFindingId("domain"),
      title: `Domain expires in ${daysRemaining} days`,
      severity: "medium",
      category: CATEGORY,
      description: `Domain expires in ${daysRemaining} days. Consider renewing soon.`,
      technical_detail: `Domain expiry date: ${expires}`,
      remediation: "Renew the domain and enable auto-renewal.",
      evidence: `Domain expires: ${new Date(expires).toLocaleDateString()}`,
      grc_control_codes: [],
    });
  } else {
    findings.push({
      id: makeFindingId("domain"),
      title: "Domain registration is current",
      severity: "pass",
      category: CATEGORY,
      description: `Domain is registered until ${new Date(expires).toLocaleDateString()} (${daysRemaining} days).`,
      technical_detail: `Domain expiry date: ${expires}`,
      remediation: "",
      evidence: `Domain expires: ${new Date(expires).toLocaleDateString()}`,
      grc_control_codes: [],
    });
  }
}

// ── Main export ───────────────────────────────────────────────────────────────

export async function getDomainIntel(input: string): Promise<DomainIntelResult> {
  const domain = normaliseDomain(input);
  const findings: Finding[] = [];

  // Run all async operations in parallel
  const [whois, a, mx, ns, txtRecords, foundSubdomains] = await Promise.all([
    fetchWhois(domain),
    safeDns(() => dns.resolve4(domain)).then((r) => r ?? []),
    safeDns(() => dns.resolveMx(domain)).then((r) => r?.map((m) => (m.exchange ? `${m.exchange} (${m.priority})` : "None (domain refuses email)")) ?? []),
    safeDns(() => dns.resolveNs(domain)).then((r) => r ?? []),
    lookupTxt(domain),
    fetchSubdomains(domain),
  ]);

  // Domain expiry
  checkDomainExpiry(whois?.expires ?? null, findings);

  // SPF/DMARC checks
  const txt = txtRecords ?? [];
  const subdomains = foundSubdomains ?? [];
  const spfRecord = txt.find((r) => r.startsWith("v=spf1"));
  const hasSPF = !!spfRecord;

  const dmarcTxt = await lookupTxt(`_dmarc.${domain}`);
  const hasDMARC = (dmarcTxt ?? []).some((r) => r.startsWith("v=DMARC1"));

  if (!hasSPF && txtRecords) {
    findings.push({
      id: makeFindingId("domain"),
      title: "No SPF record configured",
      severity: "high",
      category: CATEGORY,
      description: "SPF record is missing. Anyone can send emails claiming to be from this domain.",
      technical_detail: `No SPF record found at ${domain}`,
      remediation: `Add TXT record: ${domain} "v=spf1 include:_spf.yourprovider.com -all"`,
      evidence: "No v=spf1 TXT record",
      grc_control_codes: ["CI-14"],
    });
  }

  if (!hasDMARC && dmarcTxt) {
    findings.push({
      id: makeFindingId("domain"),
      title: "No DMARC record configured",
      severity: "high",
      category: CATEGORY,
      description: "DMARC is not configured. Email spoofing attacks against this domain are more likely to succeed.",
      technical_detail: `No DMARC record found at _dmarc.${domain}`,
      remediation: `Add TXT record at _dmarc.${domain}: "v=DMARC1; p=quarantine; rua=mailto:dmarc@${domain}"`,
      evidence: "No v=DMARC1 TXT record at _dmarc",
      grc_control_codes: ["CI-14"],
    });
  }

  // Subdomain findings
  const liveSubdomains = subdomains.filter((s) => s.resolves);
  if (liveSubdomains.length > 0) {
    findings.push({
      id: makeFindingId("domain"),
      title: `${liveSubdomains.length} active subdomain${liveSubdomains.length > 1 ? "s" : ""} discovered`,
      severity: "info",
      category: CATEGORY,
      description: `Found ${liveSubdomains.length} live subdomains via certificate transparency logs. Review these for shadow IT, forgotten services, and subdomain takeover risks.`,
      technical_detail: liveSubdomains.map((s) => `${s.name} → ${s.ip ?? "no IP"}`).join("\n"),
      remediation: "Review all subdomains. Decommission unused ones. Check for subdomain takeover vulnerabilities (subdomains pointing to deleted cloud services).",
      evidence: liveSubdomains.slice(0, 10).map((s) => s.name).join(", "),
      grc_control_codes: ["CIS-01", "CIS-09"],
    });
  }

  return {
    domain,
    whois: whois as WhoisData | null,
    dns: {
      a: a as string[],
      mx: mx as string[],
      ns: ns as string[],
      txt,
    },
    subdomains,
    subdomainsChecked: foundSubdomains !== null,
    hasSPF,
    hasDMARC,
    findings,
  };
}

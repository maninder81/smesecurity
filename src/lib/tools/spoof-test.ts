/**
 * Email Spoofing Tester — Tool 13.
 * Analyses SPF, DMARC, and DKIM to predict whether spoofed emails
 * from a domain would be delivered, quarantined, or rejected.
 */

import * as dns from "dns/promises";
import { makeFindingId } from "./scan-utils";
import type { Finding } from "./scan-utils";

// ── Types ────────────────────────────────────────────────────────────────────

export type SpoofOutcome =
  | "BLOCKED"      // p=reject + SPF -all + DKIM
  | "QUARANTINED"  // p=quarantine
  | "FLAGGED"      // p=none or SPF ~all
  | "DELIVERED";   // No DMARC or SPF=+all

export interface SpfDetails {
  record: string | null;
  mechanisms: string[];
  lookupCount: number;
  termination: "-all" | "~all" | "?all" | "+all" | "none";
  passes: boolean;
}

export interface DmarcDetails {
  record: string | null;
  policy: "reject" | "quarantine" | "none" | "missing";
  pct: number;
  rua: string[];
  ruf: string[];
  aspf: "r" | "s";
  adkim: "r" | "s";
}

export interface DkimSelector {
  selector: string;
  found: boolean;
  keyType?: string;
}

export interface SpoofTestResult {
  domain: string;
  outcome: SpoofOutcome;
  riskLevel: "critical" | "high" | "medium" | "low";
  riskSummary: string;
  spf: SpfDetails;
  dmarc: DmarcDetails;
  dkimSelectors: DkimSelector[];
  findings: Finding[];
}

// ── Common DKIM selectors to check ───────────────────────────────────────────

const COMMON_DKIM_SELECTORS = [
  "default", "google", "k1", "k2", "mail", "dkim", "selector1",
  "selector2", "s1", "s2", "smtp", "email", "mimecast",
];

// ── Helpers ──────────────────────────────────────────────────────────────────

async function safeTxt(name: string): Promise<string[]> {
  try {
    const records = await dns.resolveTxt(name);
    return records.map((parts) => parts.join(""));
  } catch {
    return [];
  }
}

// ── SPF Parser ───────────────────────────────────────────────────────────────

async function parseSpf(domain: string): Promise<SpfDetails> {
  const txts = await safeTxt(domain);
  const spfRecord = txts.find((r) => r.startsWith("v=spf1")) ?? null;

  if (!spfRecord) {
    return {
      record: null,
      mechanisms: [],
      lookupCount: 0,
      termination: "none",
      passes: false,
    };
  }

  const parts = spfRecord.split(/\s+/).slice(1); // Remove "v=spf1"
  const dnsLookupMechanisms = ["include", "a", "mx", "ptr", "exists", "redirect"];
  let lookupCount = 0;
  const mechanisms: string[] = [];

  let termination: SpfDetails["termination"] = "~all";

  for (const part of parts) {
    mechanisms.push(part);
    const lp = part.toLowerCase();
    if (lp === "-all") termination = "-all";
    else if (lp === "~all") termination = "~all";
    else if (lp === "?all") termination = "?all";
    else if (lp === "+all") termination = "+all";
    else if (dnsLookupMechanisms.some((m) => lp.startsWith(m + ":"))) {
      lookupCount++;
    }
  }

  return {
    record: spfRecord,
    mechanisms,
    lookupCount,
    termination,
    passes: spfRecord !== null && termination !== "+all",
  };
}

// ── DMARC Parser ─────────────────────────────────────────────────────────────

async function parseDmarc(domain: string): Promise<DmarcDetails> {
  const txts = await safeTxt(`_dmarc.${domain}`);
  const dmarcRecord = txts.find((r) => r.startsWith("v=DMARC1")) ?? null;

  if (!dmarcRecord) {
    return {
      record: null,
      policy: "missing",
      pct: 0,
      rua: [],
      ruf: [],
      aspf: "r",
      adkim: "r",
    };
  }

  const tags: Record<string, string> = {};
  for (const tag of dmarcRecord.split(";")) {
    const [k, v] = tag.trim().split("=");
    if (k && v) tags[k.trim().toLowerCase()] = v.trim();
  }

  const policyRaw = tags["p"] ?? "none";
  const policy: DmarcDetails["policy"] =
    policyRaw === "reject" ? "reject" :
    policyRaw === "quarantine" ? "quarantine" : "none";

  const rua = (tags["rua"] ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const ruf = (tags["ruf"] ?? "").split(",").map((s) => s.trim()).filter(Boolean);

  return {
    record: dmarcRecord,
    policy,
    pct: parseInt(tags["pct"] ?? "100"),
    rua,
    ruf,
    aspf: (tags["aspf"] ?? "r") as "r" | "s",
    adkim: (tags["adkim"] ?? "r") as "r" | "s",
  };
}

// ── DKIM Selector Checks ─────────────────────────────────────────────────────

async function checkDkimSelectors(domain: string): Promise<DkimSelector[]> {
  const results = await Promise.all(
    COMMON_DKIM_SELECTORS.map(async (selector) => {
      const txts = await safeTxt(`${selector}._domainkey.${domain}`);
      const dkimRecord = txts.find((r) => r.includes("v=DKIM1") || r.includes("p="));
      if (dkimRecord) {
        const ktMatch = /k=(\w+)/.exec(dkimRecord);
        return { selector, found: true, keyType: ktMatch?.[1] ?? "rsa" };
      }
      return { selector, found: false };
    })
  );
  return results;
}

// ── Outcome calculation ───────────────────────────────────────────────────────

function calcOutcome(spf: SpfDetails, dmarc: DmarcDetails, dkim: DkimSelector[]): {
  outcome: SpoofOutcome;
  riskLevel: SpoofTestResult["riskLevel"];
  riskSummary: string;
} {
  const hasDkim = dkim.some((d) => d.found);

  if (spf.termination === "+all") {
    return {
      outcome: "DELIVERED",
      riskLevel: "critical",
      riskSummary: "SPF is configured with +all (allows any sender). Spoofed emails will be delivered without any authentication failures.",
    };
  }

  if (dmarc.policy === "missing") {
    return {
      outcome: "DELIVERED",
      riskLevel: "critical",
      riskSummary: "No DMARC policy is set. Even if SPF is configured, receiving mail servers will not know what to do with failing emails. Spoofed emails will likely be delivered.",
    };
  }

  if (dmarc.policy === "none") {
    return {
      outcome: "FLAGGED",
      riskLevel: "high",
      riskSummary: "DMARC policy is 'none' (monitor only). Spoofed emails will be delivered but you may receive DMARC reports about them.",
    };
  }

  if (!spf.record && !hasDkim) {
    if (dmarc.policy === "reject") {
      return {
        outcome: "BLOCKED",
        riskLevel: "medium",
        riskSummary: "DMARC p=reject is set, but no SPF or DKIM is configured. Delivery depends on how strictly the receiving server enforces DMARC.",
      };
    }
    return {
      outcome: "FLAGGED",
      riskLevel: "high",
      riskSummary: "DMARC is configured but neither SPF nor DKIM is set. Authentication is incomplete.",
    };
  }

  if (dmarc.policy === "reject") {
    if (spf.termination === "-all" && hasDkim) {
      return {
        outcome: "BLOCKED",
        riskLevel: "low",
        riskSummary: "Excellent protection: DMARC p=reject + SPF -all + DKIM are all configured. Spoofed emails will be rejected by compliant mail servers.",
      };
    }
    return {
      outcome: "BLOCKED",
      riskLevel: "low",
      riskSummary: "DMARC p=reject is set. Most spoofed emails will be rejected, though some mail servers may not enforce DMARC strictly.",
    };
  }

  if (dmarc.policy === "quarantine") {
    return {
      outcome: "QUARANTINED",
      riskLevel: "medium",
      riskSummary: "DMARC p=quarantine is set. Spoofed emails may end up in spam folders rather than being rejected outright.",
    };
  }

  return {
    outcome: "FLAGGED",
    riskLevel: "high",
    riskSummary: "Email authentication is incomplete. Some spoofed emails may reach recipients.",
  };
}

// ── Finding generators ────────────────────────────────────────────────────────

function buildFindings(
  domain: string,
  spf: SpfDetails,
  dmarc: DmarcDetails,
  dkim: DkimSelector[],
  outcome: SpoofOutcome
): Finding[] {
  const findings: Finding[] = [];
  const hasDkim = dkim.some((d) => d.found);

  // SPF findings
  if (!spf.record) {
    findings.push({
      id: makeFindingId("spf"),
      title: "No SPF record found",
      severity: "high",
      category: "Email Authentication",
      description: `No SPF record exists for ${domain}. Any mail server can send email claiming to be from your domain.`,
      technical_detail: `TXT query for ${domain}: no v=spf1 record`,
      remediation: `Add: ${domain} TXT "v=spf1 include:_spf.yourprovider.com -all"`,
      evidence: `No SPF record at ${domain}`,
      grc_control_codes: ["CI-14", "CE-EMAIL-01"],
    });
  } else if (spf.termination === "+all") {
    findings.push({
      id: makeFindingId("spf"),
      title: "SPF record allows all senders (+all)",
      severity: "critical",
      category: "Email Authentication",
      description: "SPF +all allows ANY mail server to send as your domain.",
      technical_detail: `SPF: ${spf.record}`,
      remediation: 'Change "+all" to "-all" to reject unauthorised senders.',
      evidence: `SPF: ${spf.record}`,
      grc_control_codes: ["CI-14", "CE-EMAIL-01"],
    });
  } else if (spf.termination === "-all") {
    findings.push({
      id: makeFindingId("spf"),
      title: "SPF configured with hard fail (-all)",
      severity: "pass",
      category: "Email Authentication",
      description: "SPF is correctly configured with hard fail policy.",
      technical_detail: `SPF: ${spf.record}`,
      remediation: "",
      evidence: `SPF: ${spf.record}`,
      grc_control_codes: [],
    });
  } else {
    findings.push({
      id: makeFindingId("spf"),
      title: "SPF configured with soft fail (~all)",
      severity: "low",
      category: "Email Authentication",
      description: "SPF ~all means unauthorised emails are marked but may still be delivered.",
      technical_detail: `SPF: ${spf.record}`,
      remediation: 'Change "~all" to "-all" for stronger enforcement.',
      evidence: `SPF: ${spf.record}`,
      grc_control_codes: ["CI-14"],
    });
  }

  if (spf.lookupCount > 10) {
    findings.push({
      id: makeFindingId("spf"),
      title: `SPF record exceeds 10 DNS lookups (${spf.lookupCount})`,
      severity: "medium",
      category: "Email Authentication",
      description: "SPF records are limited to 10 DNS lookups. Exceeding this causes a PermError, effectively disabling SPF protection.",
      technical_detail: `SPF lookup count: ${spf.lookupCount}`,
      remediation: "Simplify your SPF record by removing unused includes, or use SPF flattening.",
      evidence: `SPF mechanisms: ${spf.mechanisms.join(" ")}`,
      grc_control_codes: ["CI-14"],
    });
  }

  // DMARC findings
  if (dmarc.policy === "missing") {
    findings.push({
      id: makeFindingId("dmarc"),
      title: "No DMARC record found",
      severity: "high",
      category: "Email Authentication",
      description: "DMARC is not configured. Mail servers don't know what to do with failed authentication.",
      technical_detail: `TXT query for _dmarc.${domain}: no DMARC record`,
      remediation: `Add: _dmarc.${domain} TXT "v=DMARC1; p=quarantine; rua=mailto:dmarc@${domain}"`,
      evidence: `No DMARC record at _dmarc.${domain}`,
      grc_control_codes: ["CI-14", "CE-EMAIL-01"],
    });
  } else if (dmarc.policy === "none") {
    findings.push({
      id: makeFindingId("dmarc"),
      title: "DMARC policy is 'none' (no enforcement)",
      severity: "medium",
      category: "Email Authentication",
      description: "DMARC p=none only monitors — failing emails are still delivered.",
      technical_detail: `DMARC: ${dmarc.record}`,
      remediation: 'Upgrade to p=quarantine then p=reject once DMARC reports are reviewed.',
      evidence: `_dmarc.${domain}: ${dmarc.record}`,
      grc_control_codes: ["CI-14"],
    });
  } else if (dmarc.policy === "reject") {
    findings.push({
      id: makeFindingId("dmarc"),
      title: "DMARC policy is 'reject' (maximum enforcement)",
      severity: "pass",
      category: "Email Authentication",
      description: "DMARC p=reject provides the strongest protection against spoofing.",
      technical_detail: `DMARC: ${dmarc.record}`,
      remediation: "",
      evidence: `_dmarc.${domain}: ${dmarc.record}`,
      grc_control_codes: [],
    });
  }

  if (dmarc.rua.length === 0 && dmarc.policy !== "missing") {
    findings.push({
      id: makeFindingId("dmarc"),
      title: "No DMARC reporting address (rua) configured",
      severity: "low",
      category: "Email Authentication",
      description: "Without a reporting address, you won't receive DMARC aggregate reports to monitor email authentication failures.",
      technical_detail: `DMARC: ${dmarc.record}`,
      remediation: `Add rua=mailto:dmarc@${domain} to your DMARC record.`,
      evidence: `_dmarc.${domain}: rua not set`,
      grc_control_codes: ["CI-14"],
    });
  }

  // DKIM findings
  if (!hasDkim) {
    findings.push({
      id: makeFindingId("dkim"),
      title: "No DKIM selectors found",
      severity: "medium",
      category: "Email Authentication",
      description: `None of ${COMMON_DKIM_SELECTORS.length} common DKIM selectors were found. DKIM cryptographically signs emails, providing strong authentication.`,
      technical_detail: `Checked selectors: ${COMMON_DKIM_SELECTORS.join(", ")}`,
      remediation: "Enable DKIM signing in your email provider (e.g., Google Workspace, Microsoft 365, Mailchimp) and publish the DKIM public key in DNS.",
      evidence: `No DKIM records found at [selector]._domainkey.${domain}`,
      grc_control_codes: ["CI-14", "CE-EMAIL-01"],
    });
  } else {
    const foundSelectors = dkim.filter((d) => d.found);
    findings.push({
      id: makeFindingId("dkim"),
      title: `DKIM configured (${foundSelectors.length} selector${foundSelectors.length > 1 ? "s" : ""} found)`,
      severity: "pass",
      category: "Email Authentication",
      description: `DKIM is configured with ${foundSelectors.length} selector(s): ${foundSelectors.map((d) => d.selector).join(", ")}`,
      technical_detail: foundSelectors.map((d) => `${d.selector}._domainkey.${domain} (${d.keyType ?? "rsa"})`).join("\n"),
      remediation: "",
      evidence: foundSelectors.map((d) => `${d.selector}._domainkey.${domain}: found`).join("\n"),
      grc_control_codes: [],
    });
  }

  // Overall outcome finding
  if (outcome === "DELIVERED") {
    findings.push({
      id: makeFindingId("spoof"),
      title: "⚠ Spoofed emails would likely be DELIVERED",
      severity: "critical",
      category: "Spoofing Risk",
      description: "Based on your current email authentication configuration, an attacker could send emails that appear to come from your domain, and those emails would likely be delivered to recipients' inboxes.",
      technical_detail: `Outcome: ${outcome}`,
      remediation: "Immediately configure SPF (-all), DMARC (p=reject), and DKIM to prevent email spoofing.",
      evidence: `SPF: ${spf.record ?? "missing"} | DMARC: ${dmarc.record ?? "missing"} | DKIM: ${hasDkim ? "found" : "missing"}`,
      grc_control_codes: ["CI-14", "CE-EMAIL-01"],
    });
  }

  return findings;
}

// ── Main export ───────────────────────────────────────────────────────────────

export async function runSpoofTest(domain: string): Promise<SpoofTestResult> {
  const [spf, dmarc, dkimSelectors] = await Promise.all([
    parseSpf(domain),
    parseDmarc(domain),
    checkDkimSelectors(domain),
  ]);

  const { outcome, riskLevel, riskSummary } = calcOutcome(spf, dmarc, dkimSelectors);
  const findings = buildFindings(domain, spf, dmarc, dkimSelectors, outcome);

  return {
    domain,
    outcome,
    riskLevel,
    riskSummary,
    spf,
    dmarc,
    dkimSelectors: dkimSelectors.filter((d) => d.found), // Only return found selectors
    findings,
  };
}

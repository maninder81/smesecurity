/**
 * DNS Health Checker — Tool 8.
 * Uses Node.js dns.promises to check NS, SOA, A/AAAA, MX, CAA, DNSSEC, SPF, DMARC.
 */

import * as dns from "dns/promises";
import type { Finding } from "./scan-utils";
import { makeFindingId, calculateGrade } from "./scan-utils";
import { assertDomainExists, checkDnssecStatus, lookupTxt } from "./probe";

// ── Types ────────────────────────────────────────────────────────────────────

export interface DnsHealthResult {
  domain: string;
  grade: string;
  score: number;
  findings: Finding[];
  records: {
    ns: string[];
    mx: { exchange: string; priority: number }[];
    a: string[];
    aaaa: string[];
    txt: string[];
    caa: string[];
    /** Null when it could not be checked */
    hasDnssec: boolean | null;
    spf: string | null;
    dmarc: string | null;
  };
}

const CATEGORY = "DNS Health";

// ── Helpers ─────────────────────────────────────────────────────────────────

async function safeResolve<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch {
    return null;
  }
}

/**
 * Nameservers live on the parent for subdomains (shop.example.com), so walk up
 * until some are found.
 */
async function findNameservers(domain: string): Promise<string[]> {
  const labels = domain.split(".");
  for (let i = 0; i <= labels.length - 2; i++) {
    const ns = await safeResolve(() => dns.resolveNs(labels.slice(i).join(".")));
    if (ns?.length) return ns;
  }
  return [];
}

// ── Individual checks ────────────────────────────────────────────────────────

async function checkNs(domain: string, findings: Finding[]): Promise<string[]> {
  const ns = await findNameservers(domain);
  if (ns.length === 0) {
    findings.push({
      id: makeFindingId("dns"),
      title: "No NS records found",
      severity: "critical",
      category: CATEGORY,
      description: "No authoritative nameservers were found for this domain. DNS resolution will fail.",
      technical_detail: `NS lookup for ${domain} returned no results.`,
      remediation: "Ensure at least two NS records are configured with your domain registrar.",
      evidence: `NS query for ${domain}: no results`,
      grc_control_codes: ["CIS-09"],
    });
    return [];
  }

  if (ns.length < 2) {
    findings.push({
      id: makeFindingId("dns"),
      title: "Only one nameserver configured",
      severity: "medium",
      category: CATEGORY,
      description: "A single nameserver creates a single point of failure. If this server goes offline, your domain becomes unreachable.",
      technical_detail: `NS records: ${ns.join(", ")}`,
      remediation: "Add at least a secondary nameserver. Most DNS providers include this by default.",
      evidence: `NS: ${ns.join(", ")} (only 1 nameserver)`,
      grc_control_codes: ["CIS-09"],
    });
  } else {
    findings.push({
      id: makeFindingId("dns"),
      title: "Multiple nameservers configured",
      severity: "pass",
      category: CATEGORY,
      description: `${ns.length} nameservers are configured, providing redundancy.`,
      technical_detail: `NS: ${ns.join(", ")}`,
      remediation: "",
      evidence: `NS: ${ns.join(", ")}`,
      grc_control_codes: [],
    });
  }

  return ns;
}

async function checkMx(domain: string, findings: Finding[]): Promise<{ exchange: string; priority: number }[]> {
  const mx = await safeResolve(() => dns.resolveMx(domain));
  if (!mx || mx.length === 0) {
    findings.push({
      id: makeFindingId("dns"),
      title: "No MX records found",
      severity: "info",
      category: CATEGORY,
      description: "No mail exchange records were found. This domain cannot receive email. This may be intentional if it is not used for email.",
      technical_detail: `MX lookup for ${domain} returned no results.`,
      remediation: "If this domain should receive email, add MX records pointing to your mail server.",
      evidence: `MX query for ${domain}: no results`,
      grc_control_codes: [],
    });
    return [];
  }

  // A single MX pointing nowhere is the standard way to refuse email (RFC 7505)
  if (mx.length === 1 && mx[0].exchange === "") {
    findings.push({
      id: makeFindingId("dns"),
      title: "This domain is set to refuse email",
      severity: "pass",
      category: CATEGORY,
      description: "A null MX record tells other mail servers that this domain does not accept email.",
      technical_detail: "MX 0 . (null MX)",
      remediation: "If this domain should receive email, replace the null MX record with your mail server.",
      evidence: "MX 0 .",
      grc_control_codes: [],
    });
    return [];
  }

  if (mx.length === 1) {
    findings.push({
      id: makeFindingId("dns"),
      title: "Only one MX record — no email failover",
      severity: "low",
      category: CATEGORY,
      description: "A single MX record means that if your mail server is down, inbound email will bounce. A backup MX is recommended.",
      technical_detail: `MX: ${mx[0].exchange} (priority ${mx[0].priority})`,
      remediation: "Add a secondary MX record with a higher priority number (lower priority) as a failover mail server.",
      evidence: `MX: ${mx[0].exchange} priority ${mx[0].priority}`,
      grc_control_codes: [],
    });
  } else {
    findings.push({
      id: makeFindingId("dns"),
      title: "Multiple MX records configured",
      severity: "pass",
      category: CATEGORY,
      description: `${mx.length} MX records provide email redundancy.`,
      technical_detail: mx.map((m) => `${m.exchange} (${m.priority})`).join(", "),
      remediation: "",
      evidence: mx.map((m) => `MX ${m.priority} ${m.exchange}`).join("\n"),
      grc_control_codes: [],
    });
  }

  return mx;
}

async function checkCaa(domain: string, findings: Finding[]): Promise<string[]> {
  const caa = await safeResolve(() => dns.resolveCaa(domain));
  if (!caa || caa.length === 0) {
    findings.push({
      id: makeFindingId("dns"),
      title: "No CAA records — any CA can issue certificates",
      severity: "medium",
      category: CATEGORY,
      description: "Certificate Authority Authorisation (CAA) records restrict which CAs can issue SSL certificates for your domain. Without them, any CA can issue a certificate, increasing the risk of mis-issuance.",
      technical_detail: `CAA lookup for ${domain}: no records`,
      remediation: `Add a CAA record to restrict certificate issuance. Example: ${domain} CAA 0 issue "letsencrypt.org"`,
      evidence: `CAA query for ${domain}: no results`,
      grc_control_codes: ["CI-14", "CE-PKI-01"],
    });
    return [];
  }

  // Build human-readable strings from CaaRecord (critical, issue?, issuewild?, iodef?)
  const caaStrings = caa.map((r) => {
    const tag = r.issue !== undefined ? `issue "${r.issue}"` :
                r.issuewild !== undefined ? `issuewild "${r.issuewild}"` :
                r.iodef !== undefined ? `iodef "${r.iodef}"` : "unknown";
    return `${r.critical} ${tag}`;
  });
  const issuers = caa
    .map((r) => r.issue ?? r.issuewild ?? r.iodef ?? "")
    .filter(Boolean);
  findings.push({
    id: makeFindingId("dns"),
    title: "CAA records restrict certificate issuance",
    severity: "pass",
    category: CATEGORY,
    description: `CAA records restrict SSL certificate issuance to: ${issuers.join(", ")}`,
    technical_detail: `CAA: ${caaStrings.join("; ")}`,
    remediation: "",
    evidence: caaStrings.join("\n"),
    grc_control_codes: [],
  });

  return caaStrings;
}

async function checkDnssec(domain: string, findings: Finding[]): Promise<boolean | null> {
  const status = await checkDnssecStatus(domain);

  if (status === "unknown") {
    findings.push({
      id: makeFindingId("dns"),
      title: "DNSSEC could not be checked",
      severity: "info",
      category: CATEGORY,
      description: "The DNSSEC lookup didn't complete, so it isn't included in this grade. Try again later.",
      technical_detail: `No validating resolver answered for ${domain}`,
      remediation: "",
      evidence: "DNSSEC status unknown",
      grc_control_codes: [],
    });
    return null;
  }

  if (status === "broken") {
    findings.push({
      id: makeFindingId("dns"),
      title: "DNSSEC is misconfigured",
      severity: "critical",
      category: CATEGORY,
      description: "This domain's DNSSEC signatures don't validate, so many visitors can't reach it at all.",
      technical_detail: `Validating resolvers return SERVFAIL for ${domain}; it resolves only with validation off`,
      remediation: "Ask your DNS provider to re-sign the zone, or remove the old DS record at your domain registrar.",
      evidence: `DNSSEC validation failed for ${domain}`,
      grc_control_codes: ["CIS-09", "CI-14"],
    });
    return false;
  }

  if (status === "disabled") {
    findings.push({
      id: makeFindingId("dns"),
      title: "DNSSEC not enabled",
      severity: "medium",
      category: CATEGORY,
      description: "DNSSEC (DNS Security Extensions) is not configured. Without DNSSEC, DNS responses can be forged (DNS cache poisoning), redirecting users to malicious sites.",
      technical_detail: `DNS answers for ${domain} are not signed`,
      remediation: "Enable DNSSEC through your domain registrar and DNS provider. Both must support DNSSEC for it to work end-to-end.",
      evidence: `Validating resolver: ${domain} not authenticated`,
      grc_control_codes: ["CIS-09", "CI-14"],
    });
    return false;
  }

  findings.push({
    id: makeFindingId("dns"),
    title: "DNSSEC is enabled",
    severity: "pass",
    category: CATEGORY,
    description: "DNSSEC is configured, protecting DNS responses against tampering.",
    technical_detail: `DNS answers for ${domain} are signed and validate`,
    remediation: "",
    evidence: `Validating resolver: ${domain} authenticated`,
    grc_control_codes: [],
  });
  return true;
}

async function checkSpf(domain: string, findings: Finding[]): Promise<string | null> {
  const txt = await lookupTxt(domain);
  if (!txt) return null;

  const spfRecord = txt.find((r) => r.startsWith("v=spf1"));
  if (!spfRecord) {
    findings.push({
      id: makeFindingId("dns"),
      title: "No SPF record found",
      severity: "high",
      category: CATEGORY,
      description: "No SPF (Sender Policy Framework) record was found. SPF tells receiving mail servers which servers are authorised to send email on behalf of your domain. Without it, anyone can spoof emails from your domain.",
      technical_detail: `TXT lookup for ${domain}: no SPF record`,
      remediation: `Add a TXT record: ${domain} TXT "v=spf1 include:_spf.yourprovider.com ~all"`,
      evidence: `TXT query for ${domain}: no v=spf1 record`,
      grc_control_codes: ["CI-14", "CE-EMAIL-01"],
    });
    return null;
  }

  // The qualifier on "all" decides what happens to unlisted senders; a bare "all" means +all
  const allMatch = /(?:^|\s)([+?~-]?)all(?=\s|$)/i.exec(spfRecord);
  const qualifier = allMatch ? allMatch[1] || "+" : null;

  if (qualifier === "+") {
    findings.push({
      id: makeFindingId("dns"),
      title: "SPF record uses +all (allows all senders)",
      severity: "critical",
      category: CATEGORY,
      description: `Your SPF record ends with "+all" which allows ANY server to send email as your domain. This completely negates the protection SPF provides.`,
      technical_detail: `SPF: ${spfRecord}`,
      remediation: `Replace "+all" with "-all" (hard fail) or "~all" (soft fail) to restrict email sending. Recommended: "v=spf1 include:... -all"`,
      evidence: `SPF: ${spfRecord}`,
      grc_control_codes: ["CI-14", "CE-EMAIL-01"],
    });
  } else if (qualifier === "-") {
    findings.push({
      id: makeFindingId("dns"),
      title: "SPF record configured with hard fail (-all)",
      severity: "pass",
      category: CATEGORY,
      description: "SPF is correctly configured with a hard fail policy, rejecting all unauthorised senders.",
      technical_detail: `SPF: ${spfRecord}`,
      remediation: "",
      evidence: `SPF: ${spfRecord}`,
      grc_control_codes: [],
    });
  } else if (qualifier === null && /\bredirect=/i.test(spfRecord)) {
    findings.push({
      id: makeFindingId("dns"),
      title: "SPF policy is managed by another domain",
      severity: "info",
      category: CATEGORY,
      description: "This SPF record hands the policy to another domain using 'redirect='. Check that domain to see how strict it is.",
      technical_detail: `SPF: ${spfRecord}`,
      remediation: "",
      evidence: `SPF: ${spfRecord}`,
      grc_control_codes: [],
    });
  } else if (qualifier !== "~") {
    findings.push({
      id: makeFindingId("dns"),
      title: "SPF record doesn't restrict senders",
      severity: "medium",
      category: CATEGORY,
      description: "SPF is neutral about unlisted senders ('?all', or no 'all' rule), so it gives little protection against spoofing.",
      technical_detail: `SPF: ${spfRecord}`,
      remediation: `End the record with "~all", then move to "-all" once every legitimate sender is listed.`,
      evidence: `SPF: ${spfRecord}`,
      grc_control_codes: ["CI-14", "CE-EMAIL-01"],
    });
  } else {
    findings.push({
      id: makeFindingId("dns"),
      title: "SPF record uses soft fail (~all)",
      severity: "low",
      category: CATEGORY,
      description: "SPF is configured with '~all' (soft fail). Receiving servers may still accept emails from unauthorised senders. Consider upgrading to '-all' for stronger protection.",
      technical_detail: `SPF: ${spfRecord}`,
      remediation: `Change "~all" to "-all" for a hard fail policy once you are confident all legitimate senders are included in your SPF record.`,
      evidence: `SPF: ${spfRecord}`,
      grc_control_codes: ["CI-14"],
    });
  }

  return spfRecord;
}

async function checkDmarc(domain: string, findings: Finding[]): Promise<string | null> {
  const txt = await lookupTxt(`_dmarc.${domain}`);
  if (!txt) return null;
  const dmarcRecord = txt.find((r) => r.startsWith("v=DMARC1"));

  if (!dmarcRecord) {
    findings.push({
      id: makeFindingId("dns"),
      title: "No DMARC record found",
      severity: "high",
      category: CATEGORY,
      description: "No DMARC record was found. DMARC (Domain-based Message Authentication, Reporting & Conformance) tells receiving mail servers what to do with emails that fail SPF or DKIM checks. Without DMARC, spoofed emails may still reach recipients.",
      technical_detail: `TXT lookup for _dmarc.${domain}: no DMARC record`,
      remediation: `Add a TXT record at _dmarc.${domain}: "v=DMARC1; p=quarantine; rua=mailto:dmarc@${domain}"`,
      evidence: `TXT query for _dmarc.${domain}: no v=DMARC1 record`,
      grc_control_codes: ["CI-14", "CE-EMAIL-01"],
    });
    return null;
  }

  // Check policy strength
  const policyMatch = /(?:^|;)\s*p\s*=\s*(\w+)/i.exec(dmarcRecord);
  const policy = policyMatch?.[1]?.toLowerCase() ?? "none";

  if (policy === "none") {
    findings.push({
      id: makeFindingId("dns"),
      title: "DMARC policy is set to none (monitor only)",
      severity: "medium",
      category: CATEGORY,
      description: "DMARC is configured with 'p=none', which only monitors but takes no action on failing emails. Spoofed emails will still be delivered to recipients.",
      technical_detail: `DMARC: ${dmarcRecord}`,
      remediation: `Upgrade your DMARC policy: change "p=none" to "p=quarantine" or "p=reject" once you have reviewed DMARC reports and confirmed all legitimate senders are covered.`,
      evidence: `_dmarc.${domain} TXT: ${dmarcRecord}`,
      grc_control_codes: ["CI-14", "CE-EMAIL-01"],
    });
  } else if (policy === "quarantine") {
    findings.push({
      id: makeFindingId("dns"),
      title: "DMARC policy is quarantine",
      severity: "pass",
      category: CATEGORY,
      description: "DMARC is configured to quarantine failing emails. Consider upgrading to 'p=reject' for maximum protection.",
      technical_detail: `DMARC: ${dmarcRecord}`,
      remediation: "Consider upgrading to 'p=reject' for the strongest protection.",
      evidence: `_dmarc.${domain} TXT: ${dmarcRecord}`,
      grc_control_codes: [],
    });
  } else if (policy === "reject") {
    findings.push({
      id: makeFindingId("dns"),
      title: "DMARC policy is reject (maximum protection)",
      severity: "pass",
      category: CATEGORY,
      description: "DMARC is configured with the strongest policy 'p=reject'. Emails failing authentication checks will be rejected.",
      technical_detail: `DMARC: ${dmarcRecord}`,
      remediation: "",
      evidence: `_dmarc.${domain} TXT: ${dmarcRecord}`,
      grc_control_codes: [],
    });
  }

  return dmarcRecord;
}

// ── Main export ──────────────────────────────────────────────────────────────

export async function checkDnsHealth(domain: string): Promise<DnsHealthResult> {
  const findings: Finding[] = [];
  await assertDomainExists(domain);

  // Resolve all checks in parallel
  const [ns, mx, a, aaaa, txt, caa, , spf, dmarc, hasDnssec] = await Promise.all([
    checkNs(domain, findings),
    checkMx(domain, findings),
    safeResolve(() => dns.resolve4(domain)).then((r) => r ?? []),
    safeResolve(() => dns.resolve6(domain)).then((r) => r ?? []),
    lookupTxt(domain).then((r) => r ?? []),
    checkCaa(domain, findings),
    Promise.resolve(), // placeholder
    checkSpf(domain, findings),
    checkDmarc(domain, findings),
    checkDnssec(domain, findings),
  ]);

  const { grade, score } = calculateGrade(findings);

  return {
    domain,
    grade,
    score,
    findings,
    records: {
      ns,
      mx,
      a: a as string[],
      aaaa: aaaa as string[],
      txt: txt as string[],
      caa: caa as string[],
      hasDnssec: hasDnssec,
      spf: spf as string | null,
      dmarc: dmarc as string | null,
    },
  };
}

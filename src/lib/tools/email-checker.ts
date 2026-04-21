import dns from "dns/promises";

// ── Types ────────────────────────────────────────────────────────────────────

export interface SpfResult {
  found: boolean;
  record?: string;
  strict: boolean;
  warnings: string[];
}

export interface DmarcResult {
  found: boolean;
  record?: string;
  policy?: string;
  reportingConfigured: boolean;
  warnings: string[];
}

export interface DkimSelectorResult {
  name: string;
  found: boolean;
}

export interface DkimResult {
  found: boolean;
  selectors: DkimSelectorResult[];
}

export interface MxResult {
  found: boolean;
  records: string[];
}

export type OverallGrade = "A" | "B" | "C" | "D" | "F";

export interface EmailSecurityResults {
  domain: string;
  spf: SpfResult;
  dmarc: DmarcResult;
  dkim: DkimResult;
  mx: MxResult;
  overallGrade: OverallGrade;
  checkedAt: string;
}

// ── Constants ────────────────────────────────────────────────────────────────

const COMMON_DKIM_SELECTORS = ["google", "default", "selector1", "selector2", "k1"];
const DNS_TIMEOUT_MS = 10_000;

// ── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Wraps a DNS lookup with a timeout to prevent hanging on unresponsive servers.
 */
async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error("DNS lookup timed out")), ms)
    ),
  ]);
}

// ── SPF Check ────────────────────────────────────────────────────────────────

async function checkSpf(domain: string): Promise<SpfResult> {
  const result: SpfResult = {
    found: false,
    strict: false,
    warnings: [],
  };

  try {
    const txtRecords = await withTimeout(dns.resolveTxt(domain), DNS_TIMEOUT_MS);
    const flatRecords = txtRecords.map((chunks) => chunks.join(""));

    const spfRecords = flatRecords.filter((r) => r.toLowerCase().startsWith("v=spf1"));

    if (spfRecords.length === 0) {
      result.warnings.push("No SPF record found. Anyone can send email pretending to be your domain.");
      return result;
    }

    if (spfRecords.length > 1) {
      result.warnings.push(
        "Multiple SPF records found. Only one SPF record is allowed per domain — this can cause delivery failures."
      );
    }

    result.found = true;
    result.record = spfRecords[0];

    // Check enforcement mechanism
    const record = spfRecords[0].toLowerCase();

    if (record.endsWith("-all")) {
      result.strict = true;
    } else if (record.endsWith("~all")) {
      result.warnings.push(
        "SPF uses soft fail (~all). Consider switching to hard fail (-all) for stronger protection."
      );
    } else if (record.endsWith("?all")) {
      result.warnings.push(
        "SPF uses neutral (?all), which provides no protection. Use -all or ~all instead."
      );
    } else if (record.endsWith("+all")) {
      result.warnings.push(
        "SPF uses +all, which allows anyone to send email as your domain. This is extremely dangerous."
      );
    } else if (!record.includes("all")) {
      result.warnings.push(
        'SPF record has no "all" mechanism. Add -all at the end to reject unauthorised senders.'
      );
    }

    // Check for too many DNS lookups (max 10 per RFC 7208)
    const lookupMechanisms = (record.match(/\b(include:|a:|mx:|ptr:|exists:|redirect=)/gi) || []);
    if (lookupMechanisms.length > 8) {
      result.warnings.push(
        `SPF record has ${lookupMechanisms.length} lookup mechanisms. The limit is 10 — exceeding it will cause SPF to fail.`
      );
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    if (message.includes("ENOTFOUND") || message.includes("ENODATA")) {
      result.warnings.push("No SPF record found. Your domain has no email authentication policy.");
    } else {
      result.warnings.push(`Could not check SPF: ${message}`);
    }
  }

  return result;
}

// ── DMARC Check ──────────────────────────────────────────────────────────────

async function checkDmarc(domain: string): Promise<DmarcResult> {
  const result: DmarcResult = {
    found: false,
    reportingConfigured: false,
    warnings: [],
  };

  try {
    const dmarcDomain = `_dmarc.${domain}`;
    const txtRecords = await withTimeout(dns.resolveTxt(dmarcDomain), DNS_TIMEOUT_MS);
    const flatRecords = txtRecords.map((chunks) => chunks.join(""));

    const dmarcRecords = flatRecords.filter((r) => r.toLowerCase().startsWith("v=dmarc1"));

    if (dmarcRecords.length === 0) {
      result.warnings.push(
        "No DMARC record found. Without DMARC, you have no visibility into who is sending email as your domain."
      );
      return result;
    }

    result.found = true;
    result.record = dmarcRecords[0];

    // Parse policy
    const policyMatch = dmarcRecords[0].match(/;\s*p\s*=\s*(\w+)/i);
    if (policyMatch) {
      result.policy = policyMatch[1].toLowerCase();

      if (result.policy === "none") {
        result.warnings.push(
          'DMARC policy is set to "none" (monitor only). This does not block spoofed emails. Consider moving to "quarantine" or "reject".'
        );
      } else if (result.policy === "quarantine") {
        result.warnings.push(
          'DMARC policy is set to "quarantine". For maximum protection, consider upgrading to "reject" once you have confirmed legitimate senders are passing.'
        );
      }
      // "reject" is the strongest — no warning needed
    } else {
      result.warnings.push("DMARC record is missing a policy (p=) tag. This is required.");
    }

    // Check reporting
    const hasRua = /;\s*rua\s*=/i.test(dmarcRecords[0]);
    const hasRuf = /;\s*ruf\s*=/i.test(dmarcRecords[0]);
    result.reportingConfigured = hasRua;

    if (!hasRua) {
      result.warnings.push(
        "No aggregate reporting address (rua) configured. Add one to receive reports about email authentication failures."
      );
    }

    if (!hasRuf && result.policy !== "none") {
      result.warnings.push(
        "No forensic reporting address (ruf) configured. Consider adding one for detailed failure reports."
      );
    }

    // Check subdomain policy
    const spMatch = dmarcRecords[0].match(/;\s*sp\s*=\s*(\w+)/i);
    if (!spMatch) {
      result.warnings.push(
        "No subdomain policy (sp=) defined. Subdomains will inherit the main policy, but it is best practice to set this explicitly."
      );
    }

    // Check percentage
    const pctMatch = dmarcRecords[0].match(/;\s*pct\s*=\s*(\d+)/i);
    if (pctMatch && parseInt(pctMatch[1], 10) < 100) {
      result.warnings.push(
        `DMARC is only applied to ${pctMatch[1]}% of messages. Increase to 100% for full coverage.`
      );
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    if (message.includes("ENOTFOUND") || message.includes("ENODATA")) {
      result.warnings.push("No DMARC record found. Your domain is not protected against email spoofing.");
    } else {
      result.warnings.push(`Could not check DMARC: ${message}`);
    }
  }

  return result;
}

// ── DKIM Check ───────────────────────────────────────────────────────────────

async function checkDkim(domain: string): Promise<DkimResult> {
  const selectors: DkimSelectorResult[] = [];
  let anyFound = false;

  for (const selector of COMMON_DKIM_SELECTORS) {
    const dkimDomain = `${selector}._domainkey.${domain}`;
    let found = false;

    try {
      const txtRecords = await withTimeout(dns.resolveTxt(dkimDomain), DNS_TIMEOUT_MS);
      const flatRecords = txtRecords.map((chunks) => chunks.join(""));

      // A DKIM record typically contains "v=DKIM1" or at least a "p=" public key
      found = flatRecords.some(
        (r) => r.toLowerCase().includes("v=dkim1") || r.includes("p=")
      );

      if (found) {
        anyFound = true;
      }
    } catch {
      // ENOTFOUND / ENODATA means the selector does not exist — this is normal
      found = false;
    }

    selectors.push({ name: selector, found });
  }

  // Also try CNAME lookups for selectors (some providers use CNAME for DKIM)
  if (!anyFound) {
    for (const selector of COMMON_DKIM_SELECTORS) {
      const dkimDomain = `${selector}._domainkey.${domain}`;
      try {
        const cnameRecords = await withTimeout(dns.resolveCname(dkimDomain), DNS_TIMEOUT_MS);
        if (cnameRecords.length > 0) {
          anyFound = true;
          const existing = selectors.find((s) => s.name === selector);
          if (existing) {
            existing.found = true;
          }
        }
      } catch {
        // Expected for most selectors
      }
    }
  }

  return {
    found: anyFound,
    selectors,
  };
}

// ── MX Check ─────────────────────────────────────────────────────────────────

async function checkMx(domain: string): Promise<MxResult> {
  try {
    const mxRecords = await withTimeout(dns.resolveMx(domain), DNS_TIMEOUT_MS);

    if (!mxRecords || mxRecords.length === 0) {
      return { found: false, records: [] };
    }

    // Sort by priority (lower = higher priority) and extract exchange names
    const sorted = mxRecords
      .sort((a, b) => a.priority - b.priority)
      .map((r) => r.exchange);

    return { found: true, records: sorted };
  } catch {
    return { found: false, records: [] };
  }
}

// ── Grading ──────────────────────────────────────────────────────────────────

function calculateGrade(
  spf: SpfResult,
  dmarc: DmarcResult,
  dkim: DkimResult,
  mx: MxResult
): OverallGrade {
  let score = 0;
  const maxScore = 100;

  // SPF — up to 30 points
  if (spf.found) {
    score += 15;
    if (spf.strict) {
      score += 15;
    } else if (spf.warnings.length <= 1) {
      score += 8;
    }
  }

  // DMARC — up to 30 points
  if (dmarc.found) {
    score += 10;
    if (dmarc.policy === "reject") {
      score += 15;
    } else if (dmarc.policy === "quarantine") {
      score += 10;
    } else if (dmarc.policy === "none") {
      score += 3;
    }
    if (dmarc.reportingConfigured) {
      score += 5;
    }
  }

  // DKIM — up to 25 points
  if (dkim.found) {
    score += 25;
  }

  // MX — up to 15 points
  if (mx.found) {
    score += 15;
  }

  const percentage = (score / maxScore) * 100;

  if (percentage >= 85) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 50) return "C";
  if (percentage >= 30) return "D";
  return "F";
}

// ── Main Export ──────────────────────────────────────────────────────────────

export async function checkEmailSecurity(domain: string): Promise<EmailSecurityResults> {
  // Run all checks concurrently for speed
  const [spf, dmarc, dkim, mx] = await Promise.all([
    checkSpf(domain),
    checkDmarc(domain),
    checkDkim(domain),
    checkMx(domain),
  ]);

  const overallGrade = calculateGrade(spf, dmarc, dkim, mx);

  return {
    domain,
    spf,
    dmarc,
    dkim,
    mx,
    overallGrade,
    checkedAt: new Date().toISOString(),
  };
}

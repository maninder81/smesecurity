/**
 * SSL Certificate Monitor — Tool 9.
 * One-shot SSL certificate check with expiry countdown and security grade.
 */

import { SCANNER_USER_AGENT, makeFindingId, calculateGrade } from "./scan-utils";
import {
  checkHttpsRedirect,
  describeTrustError,
  inspectTls,
  renewalThresholds,
  resolveScanHost,
} from "./probe";
import type { Finding, GradeResult } from "./scan-utils";

// ── Types ────────────────────────────────────────────────────────────────────

export interface CertInfo {
  subject: string;
  issuer: string;
  validFrom: string;
  validTo: string;
  daysRemaining: number;
  isExpired: boolean;
  isSelfSigned: boolean;
  subjectAltNames: string[];
  keyType: string;
  serialNumber: string;
}

export interface SslMonitorResult {
  domain: string;
  grade: string;
  score: number;
  cert: CertInfo | null;
  httpsRedirect: boolean;
  hsts: string | null;
  findings: Finding[];
}

const CATEGORY = "SSL Certificate";

// ── HSTS header check ─────────────────────────────────────────────────────────

/** Undefined means the page could not be loaded, so nothing is known. */
async function checkHsts(hostname: string): Promise<string | null | undefined> {
  try {
    const response = await fetch(`https://${hostname}/`, {
      headers: { "User-Agent": SCANNER_USER_AGENT },
      signal: AbortSignal.timeout(6_000),
    });
    return response.headers.get("strict-transport-security");
  } catch {
    return undefined;
  }
}

// ── Main export ───────────────────────────────────────────────────────────────

export async function checkSslCertificate(domain: string): Promise<SslMonitorResult> {
  const findings: Finding[] = [];

  // Run parallel checks
  const host = await resolveScanHost(domain);
  const [{ cert: rawCert, trustError, selfSigned: isSelfSigned }, redirect, hstsHeader] =
    await Promise.all([inspectTls(host), checkHttpsRedirect(host), checkHsts(host)]);
  const httpsRedirect = redirect !== "none";

  let cert: CertInfo | null = null;

  if (rawCert) {
    const now = new Date();
    const validTo = new Date(rawCert.valid_to);
    const validFrom = new Date(rawCert.valid_from);
    const daysRemaining = Math.floor((validTo.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    const isExpired = validTo.getTime() < now.getTime();
    const { urgentDays, soonDays } = renewalThresholds(validFrom, validTo);

    const subjectCN = (Array.isArray(rawCert.subject?.CN) ? rawCert.subject.CN[0] : rawCert.subject?.CN) ?? "";
    const issuerCN = (Array.isArray(rawCert.issuer?.CN) ? rawCert.issuer.CN[0] : rawCert.issuer?.CN) ?? "";
    const issuerO = (Array.isArray(rawCert.issuer?.O) ? rawCert.issuer.O[0] : rawCert.issuer?.O) ?? "";

    // Extract SANs
    const altNames: string[] = [];
    if (rawCert.subjectaltname) {
      const sanMatches = rawCert.subjectaltname.match(/DNS:[^\s,]+/g) ?? [];
      altNames.push(...sanMatches.map((s) => s.replace("DNS:", "")));
    }

    cert = {
      subject: subjectCN,
      issuer: `${issuerCN} (${issuerO})`,
      validFrom: validFrom.toISOString(),
      validTo: validTo.toISOString(),
      daysRemaining,
      isExpired,
      isSelfSigned,
      subjectAltNames: altNames,
      keyType: rawCert.modulus ? "RSA" : "ECDSA",
      serialNumber: rawCert.serialNumber ?? "",
    };

    // Expiry findings
    if (isExpired) {
      findings.push({
        id: makeFindingId("ssl"),
        title: "SSL certificate has expired",
        severity: "critical",
        category: CATEGORY,
        description: `The SSL certificate for ${domain} expired ${Math.abs(daysRemaining)} days ago. Browsers will display a security warning to all visitors, and many will refuse to connect.`,
        technical_detail: `Certificate expired: ${validTo.toLocaleDateString()} (${Math.abs(daysRemaining)} days ago)`,
        remediation: "Renew the SSL certificate immediately. Consider using Let's Encrypt with auto-renewal, or configure certificate monitoring alerts.",
        evidence: `Valid to: ${validTo.toLocaleDateString()} (EXPIRED)`,
        grc_control_codes: ["CI-14", "CE-PKI-01"],
      });
    } else if (daysRemaining < urgentDays) {
      findings.push({
        id: makeFindingId("ssl"),
        title: `SSL certificate expires in ${daysRemaining} days — URGENT`,
        severity: "high",
        category: CATEGORY,
        description: `The SSL certificate expires in ${daysRemaining} days. Immediate renewal is required to avoid service disruption.`,
        technical_detail: `Certificate valid until: ${validTo.toLocaleDateString()}`,
        remediation: "Renew the SSL certificate immediately. Set up auto-renewal with Let's Encrypt or your certificate provider.",
        evidence: `Expires: ${validTo.toLocaleDateString()} (${daysRemaining} days)`,
        grc_control_codes: ["CI-14", "CE-PKI-01"],
      });
    } else if (daysRemaining < soonDays) {
      findings.push({
        id: makeFindingId("ssl"),
        title: `SSL certificate expires in ${daysRemaining} days`,
        severity: "low",
        category: CATEGORY,
        description: `The SSL certificate expires in ${daysRemaining} days. Plan renewal soon to avoid service interruption.`,
        technical_detail: `Certificate valid until: ${validTo.toLocaleDateString()}`,
        remediation: "Schedule certificate renewal. Many hosting providers support automatic renewal.",
        evidence: `Expires: ${validTo.toLocaleDateString()} (${daysRemaining} days)`,
        grc_control_codes: ["CI-14"],
      });
    } else {
      findings.push({
        id: makeFindingId("ssl"),
        title: `SSL certificate valid for ${daysRemaining} days`,
        severity: "pass",
        category: CATEGORY,
        description: `Certificate is valid until ${validTo.toLocaleDateString()}.`,
        technical_detail: `Subject: ${subjectCN} | Issuer: ${issuerCN} | Valid: ${validFrom.toLocaleDateString()} – ${validTo.toLocaleDateString()}`,
        remediation: "",
        evidence: `Expires: ${validTo.toLocaleDateString()} (${daysRemaining} days remaining)`,
        grc_control_codes: [],
      });
    }

    // Self-signed check
    if (isSelfSigned) {
      findings.push({
        id: makeFindingId("ssl"),
        title: "Self-signed certificate detected",
        severity: "critical",
        category: CATEGORY,
        description: "The SSL certificate is self-signed. Browsers will show a security warning to all visitors, severely damaging trust and potentially blocking access.",
        technical_detail: `Issuer: ${issuerCN} = Subject: ${subjectCN}`,
        remediation: "Replace the self-signed certificate with one from a trusted Certificate Authority. Let's Encrypt provides free certificates with auto-renewal.",
        evidence: `Subject CN: ${subjectCN} = Issuer CN: ${issuerCN}`,
        grc_control_codes: ["CI-14", "CE-PKI-01"],
      });
    }

    // Any other reason browsers would reject it (expired certificates are covered above)
    if (trustError && !isSelfSigned && !isExpired) {
      const incompleteChain = trustError.startsWith("UNABLE_TO_");
      findings.push({
        id: makeFindingId("ssl"),
        title: incompleteChain ? "Certificate chain is incomplete" : "Browsers won't trust this certificate",
        severity: incompleteChain ? "high" : "critical",
        category: CATEGORY,
        description: describeTrustError(trustError),
        technical_detail: `Certificate verification failed: ${trustError}`,
        remediation: "Install a certificate that covers this exact address, along with any intermediate certificates your provider supplies.",
        evidence: `Verification error: ${trustError}`,
        grc_control_codes: ["CI-14", "CE-PKI-01"],
      });
    }
  } else {
    findings.push({
      id: makeFindingId("ssl"),
      title: "Could not retrieve SSL certificate",
      severity: "critical",
      category: CATEGORY,
      description: "No SSL certificate could be retrieved from this domain. The site may not have HTTPS configured, or may be unreachable.",
      technical_detail: `TLS connection to ${domain}:443 failed`,
      remediation: "Ensure HTTPS is configured on your server. Install an SSL certificate from a trusted CA.",
      evidence: `TLS connect to ${domain}:443: failed`,
      grc_control_codes: ["CI-14", "CE-PKI-01"],
    });
  }

  // HTTP → HTTPS redirect
  if (!httpsRedirect) {
    findings.push({
      id: makeFindingId("ssl"),
      title: "HTTP does not redirect to HTTPS",
      severity: "medium",
      category: CATEGORY,
      description: "Accessing the site over HTTP does not automatically redirect to HTTPS. Users visiting via HTTP will not benefit from encryption.",
      technical_detail: `HTTP GET ${domain}:80 → no HTTPS redirect`,
      remediation: "Configure a permanent redirect (301) from HTTP to HTTPS. In Apache: RewriteRule ^(.*) https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]. In nginx: return 301 https://$host$request_uri;",
      evidence: `HTTP port 80 → no redirect to https://`,
      grc_control_codes: ["CI-14"],
    });
  } else {
    findings.push({
      id: makeFindingId("ssl"),
      title: redirect === "closed" ? "No unencrypted version of the site" : "HTTP redirects to HTTPS",
      severity: "pass",
      category: CATEGORY,
      description:
        redirect === "closed"
          ? "Nothing answers over plain HTTP, so visitors can only connect securely."
          : "HTTP traffic is automatically redirected to HTTPS.",
      technical_detail: redirect === "closed" ? "HTTP port 80 is closed" : "HTTP:80 → HTTPS redirect confirmed",
      remediation: "",
      evidence: redirect === "closed" ? "HTTP port 80: no response" : "HTTP port 80 → redirect to https://",
      grc_control_codes: [],
    });
  }

  // HSTS check
  if (hstsHeader === undefined) {
    // The page didn't load (usually a certificate problem reported above)
  } else if (!hstsHeader) {
    findings.push({
      id: makeFindingId("ssl"),
      title: "HSTS (Strict-Transport-Security) header missing",
      severity: "medium",
      category: CATEGORY,
      description: "The Strict-Transport-Security header is not set. Without HSTS, browsers may allow downgrade attacks.",
      technical_detail: "Strict-Transport-Security header not present in HTTPS response",
      remediation: 'Add header: Strict-Transport-Security: max-age=31536000; includeSubDomains; preload',
      evidence: "No Strict-Transport-Security header in HTTPS response",
      grc_control_codes: ["CI-14"],
    });
  } else {
    const maxAgeMatch = /max-age=(\d+)/.exec(hstsHeader);
    const maxAge = parseInt(maxAgeMatch?.[1] ?? "0");
    findings.push({
      id: makeFindingId("ssl"),
      title: "HSTS is configured",
      severity: maxAge >= 31536000 ? "pass" : "low",
      category: CATEGORY,
      description: `Strict-Transport-Security is set${maxAge < 31536000 ? ` with a max-age of ${maxAge}s (recommended: 31536000s / 1 year)` : "."}`,
      technical_detail: `Strict-Transport-Security: ${hstsHeader}`,
      remediation: maxAge < 31536000 ? "Increase max-age to at least 31536000 (1 year)." : "",
      evidence: `Strict-Transport-Security: ${hstsHeader}`,
      grc_control_codes: [],
    });
  }

  const { grade, score }: GradeResult = calculateGrade(findings);

  return { domain, grade, score, cert, httpsRedirect, hsts: hstsHeader ?? null, findings };
}

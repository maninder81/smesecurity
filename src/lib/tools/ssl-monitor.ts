/**
 * SSL Certificate Monitor — Tool 9.
 * One-shot SSL certificate check with expiry countdown and security grade.
 */

import * as tls from "tls";
import * as net from "net";
import { makeFindingId, calculateGrade } from "./scan-utils";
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

// ── TLS certificate fetcher ──────────────────────────────────────────────────

function fetchCertificate(hostname: string, port = 443, timeoutMs = 8_000): Promise<tls.DetailedPeerCertificate | null> {
  return new Promise((resolve) => {
    let done = false;
    const cleanup = (result: tls.DetailedPeerCertificate | null) => {
      if (done) return;
      done = true;
      resolve(result);
    };

    try {
      const socket = tls.connect(
        { host: hostname, port, servername: hostname, rejectUnauthorized: false },
        () => {
          try {
            const cert = socket.getPeerCertificate(true);
            socket.destroy();
            cleanup(cert.raw ? cert : null);
          } catch {
            socket.destroy();
            cleanup(null);
          }
        }
      );

      socket.setTimeout(timeoutMs);
      socket.on("timeout", () => { socket.destroy(); cleanup(null); });
      socket.on("error", () => cleanup(null));
    } catch {
      cleanup(null);
    }
  });
}

// ── HTTP → HTTPS redirect check ───────────────────────────────────────────────

async function checkHttpRedirect(hostname: string): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      const socket = new net.Socket();
      socket.setTimeout(5_000);

      socket.connect(80, hostname, () => {
        socket.write(`GET / HTTP/1.1\r\nHost: ${hostname}\r\nConnection: close\r\n\r\n`);
      });

      let data = "";
      socket.on("data", (chunk) => { data += chunk.toString(); });
      socket.on("close", () => {
        const firstLine = data.split("\r\n")[0] ?? "";
        const location = data.match(/Location:\s*(.+)/i)?.[1]?.trim() ?? "";
        resolve(
          (firstLine.includes("301") || firstLine.includes("302")) &&
          location.startsWith("https://")
        );
      });
      socket.on("error", () => resolve(false));
      socket.on("timeout", () => { socket.destroy(); resolve(false); });
    } catch {
      resolve(false);
    }
  });
}

// ── HSTS header check ─────────────────────────────────────────────────────────

async function checkHsts(hostname: string): Promise<string | null> {
  try {
    const response = await fetch(`https://${hostname}/`, {
      headers: { "User-Agent": "SMESecurity-Scanner/1.0" },
      signal: AbortSignal.timeout(6_000),
    });
    return response.headers.get("strict-transport-security");
  } catch {
    return null;
  }
}

// ── Main export ───────────────────────────────────────────────────────────────

export async function checkSslCertificate(domain: string): Promise<SslMonitorResult> {
  const findings: Finding[] = [];

  // Run parallel checks
  const [rawCert, httpsRedirect, hstsHeader] = await Promise.all([
    fetchCertificate(domain),
    checkHttpRedirect(domain),
    checkHsts(domain),
  ]);

  let cert: CertInfo | null = null;

  if (rawCert) {
    const now = new Date();
    const validTo = new Date(rawCert.valid_to);
    const validFrom = new Date(rawCert.valid_from);
    const daysRemaining = Math.floor((validTo.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    const isExpired = daysRemaining < 0;

    const subjectCN = (Array.isArray(rawCert.subject?.CN) ? rawCert.subject.CN[0] : rawCert.subject?.CN) ?? "";
    const issuerCN = (Array.isArray(rawCert.issuer?.CN) ? rawCert.issuer.CN[0] : rawCert.issuer?.CN) ?? "";
    const issuerO = (Array.isArray(rawCert.issuer?.O) ? rawCert.issuer.O[0] : rawCert.issuer?.O) ?? "";
    const isSelfSigned = subjectCN === issuerCN && !issuerO.includes("Let's Encrypt") && !issuerO.includes("DigiCert") && !issuerO.includes("Sectigo") && !issuerO.includes("GlobalSign");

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
      keyType: "RSA",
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
    } else if (daysRemaining < 14) {
      findings.push({
        id: makeFindingId("ssl"),
        title: `SSL certificate expires in ${daysRemaining} days — URGENT`,
        severity: "critical",
        category: CATEGORY,
        description: `The SSL certificate expires in ${daysRemaining} days. Immediate renewal is required to avoid service disruption.`,
        technical_detail: `Certificate valid until: ${validTo.toLocaleDateString()}`,
        remediation: "Renew the SSL certificate immediately. Set up auto-renewal with Let's Encrypt or your certificate provider.",
        evidence: `Expires: ${validTo.toLocaleDateString()} (${daysRemaining} days)`,
        grc_control_codes: ["CI-14", "CE-PKI-01"],
      });
    } else if (daysRemaining < 30) {
      findings.push({
        id: makeFindingId("ssl"),
        title: `SSL certificate expires in ${daysRemaining} days`,
        severity: "high",
        category: CATEGORY,
        description: `The SSL certificate expires in ${daysRemaining} days. Plan renewal soon to avoid service interruption.`,
        technical_detail: `Certificate valid until: ${validTo.toLocaleDateString()}`,
        remediation: "Schedule certificate renewal. Many hosting providers support automatic renewal.",
        evidence: `Expires: ${validTo.toLocaleDateString()} (${daysRemaining} days)`,
        grc_control_codes: ["CI-14"],
      });
    } else if (daysRemaining < 60) {
      findings.push({
        id: makeFindingId("ssl"),
        title: `SSL certificate expires in ${daysRemaining} days`,
        severity: "medium",
        category: CATEGORY,
        description: "Certificate expires within 60 days. Consider renewal.",
        technical_detail: `Valid until: ${validTo.toLocaleDateString()}`,
        remediation: "Plan certificate renewal.",
        evidence: `Expires: ${validTo.toLocaleDateString()} (${daysRemaining} days)`,
        grc_control_codes: [],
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
        severity: "high",
        category: CATEGORY,
        description: "The SSL certificate is self-signed. Browsers will show a security warning to all visitors, severely damaging trust and potentially blocking access.",
        technical_detail: `Issuer: ${issuerCN} = Subject: ${subjectCN}`,
        remediation: "Replace the self-signed certificate with one from a trusted Certificate Authority. Let's Encrypt provides free certificates with auto-renewal.",
        evidence: `Subject CN: ${subjectCN} = Issuer CN: ${issuerCN}`,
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
      evidence: `HTTP port 80 → no 301/302 to https://`,
      grc_control_codes: ["CI-14"],
    });
  } else {
    findings.push({
      id: makeFindingId("ssl"),
      title: "HTTP redirects to HTTPS",
      severity: "pass",
      category: CATEGORY,
      description: "HTTP traffic is automatically redirected to HTTPS.",
      technical_detail: `HTTP:80 → HTTPS redirect confirmed`,
      remediation: "",
      evidence: "HTTP port 80 → 301/302 to https://",
      grc_control_codes: [],
    });
  }

  // HSTS check
  if (!hstsHeader) {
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

  return { domain, grade, score, cert, httpsRedirect, hsts: hstsHeader, findings };
}

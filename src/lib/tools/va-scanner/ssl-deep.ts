/**
 * SSL/TLS Deep Analysis — Category 3 of the VA Scanner.
 * Uses Node.js tls module + HTTP checks to assess SSL configuration.
 */

import * as tls from "tls";
import * as https from "https";
import type { Finding } from "../scan-utils";
import { SCANNER_USER_AGENT, makeFindingId } from "../scan-utils";
import { mapFindingToControls } from "../grc-mapper";

const CATEGORY = "SSL/TLS";

interface CertInfo {
  subject: Record<string, string>;
  issuer: Record<string, string>;
  valid_from: string;
  valid_to: string;
  fingerprint: string;
  serialNumber: string;
  subjectaltname?: string;
  bits?: number;
}

function daysUntilExpiry(validTo: string): number {
  const expiry = new Date(validTo).getTime();
  const now = Date.now();
  return Math.floor((expiry - now) / (1000 * 60 * 60 * 24));
}

async function getCertInfo(
  hostname: string,
  port = 443
): Promise<{ cert: CertInfo | null; error?: string }> {
  return new Promise((resolve) => {
    const socket = tls.connect(
      {
        host: hostname,
        port,
        servername: hostname,
        rejectUnauthorized: false, // We want to inspect invalid certs too
        timeout: 8_000,
      },
      () => {
        try {
          const cert = socket.getPeerCertificate(true);
          socket.end();
          if (!cert || !cert.subject) {
            resolve({ cert: null, error: "No certificate returned" });
            return;
          }
          resolve({
            cert: {
              subject: cert.subject as Record<string, string>,
              issuer: cert.issuer as Record<string, string>,
              valid_from: cert.valid_from,
              valid_to: cert.valid_to,
              fingerprint: cert.fingerprint,
              serialNumber: cert.serialNumber,
              subjectaltname: cert.subjectaltname,
              bits: cert.bits,
            },
          });
        } catch (e) {
          resolve({ cert: null, error: String(e) });
        }
      }
    );
    socket.on("error", (err) => resolve({ cert: null, error: err.message }));
    socket.on("timeout", () => {
      socket.destroy();
      resolve({ cert: null, error: "Connection timed out" });
    });
  });
}

async function checkHttpsRedirect(hostname: string): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      const req = https.get(
        `http://${hostname}`,
        { timeout: 5_000 } as https.RequestOptions,
        (res) => {
          const location = res.headers.location ?? "";
          resolve(
            (res.statusCode === 301 || res.statusCode === 302) &&
              location.startsWith("https://")
          );
        }
      );
      req.on("error", () => resolve(false));
      req.on("timeout", () => {
        req.destroy();
        resolve(false);
      });
    } catch {
      resolve(false);
    }
  });
}

export async function checkSslDeep(url: string): Promise<Finding[]> {
  const findings: Finding[] = [];

  let hostname: string;
  try {
    hostname = new URL(url).hostname;
  } catch {
    return [];
  }

  // Get certificate info
  const { cert, error } = await getCertInfo(hostname);

  if (error || !cert) {
    findings.push({
      id: makeFindingId("ssl"),
      title: "Could not connect to HTTPS on port 443",
      severity: "high",
      category: CATEGORY,
      description:
        "We could not establish an HTTPS connection to your server. This may mean HTTPS is not configured, or there is a certificate error.",
      technical_detail: error ?? "Unknown TLS error",
      remediation:
        "Ensure your web server has a valid SSL/TLS certificate installed and HTTPS is configured. Free certificates are available from Let's Encrypt (letsencrypt.org).",
      evidence: error ?? "TLS handshake failed",
      grc_control_codes: mapFindingToControls("cert_expired"),
    });
    return findings;
  }

  // Certificate expiry
  const daysLeft = daysUntilExpiry(cert.valid_to);
  if (daysLeft < 0) {
    findings.push({
      id: makeFindingId("ssl"),
      title: "SSL certificate has EXPIRED",
      severity: "critical",
      category: CATEGORY,
      description:
        `Your SSL certificate expired ${Math.abs(daysLeft)} day${Math.abs(daysLeft) === 1 ? "" : "s"} ago. Visitors will see security warnings and may not be able to access your site.`,
      technical_detail: `Certificate valid to: ${cert.valid_to}`,
      remediation:
        "Renew your SSL certificate immediately. If using Let's Encrypt, run: certbot renew. If purchased from a CA, log into your provider and renew. Most hosting platforms have one-click renewal.",
      evidence: `Cert expiry: ${cert.valid_to}`,
      grc_control_codes: mapFindingToControls("cert_expired"),
    });
  } else if (daysLeft < 14) {
    findings.push({
      id: makeFindingId("ssl"),
      title: `SSL certificate expires in ${daysLeft} days — renew URGENTLY`,
      severity: "critical",
      category: CATEGORY,
      description:
        `Your SSL certificate expires in ${daysLeft} days. If not renewed, visitors will see security warnings and your site may become inaccessible.`,
      technical_detail: `Certificate valid to: ${cert.valid_to}`,
      remediation:
        "Renew your SSL certificate immediately. Configure auto-renewal to prevent this in future.",
      evidence: `Cert expiry: ${cert.valid_to} (${daysLeft} days)`,
      grc_control_codes: mapFindingToControls("cert_expiring_soon"),
    });
  } else if (daysLeft < 30) {
    findings.push({
      id: makeFindingId("ssl"),
      title: `SSL certificate expires in ${daysLeft} days`,
      severity: "high",
      category: CATEGORY,
      description: `Your SSL certificate expires soon (${daysLeft} days). Plan to renew it before expiry.`,
      technical_detail: `Certificate valid to: ${cert.valid_to}`,
      remediation: "Renew your SSL certificate. Enable auto-renewal if your provider supports it.",
      evidence: `Cert expiry: ${cert.valid_to}`,
      grc_control_codes: mapFindingToControls("cert_expiring_soon"),
    });
  } else {
    findings.push({
      id: makeFindingId("ssl"),
      title: "SSL certificate is valid",
      severity: "pass",
      category: CATEGORY,
      description: `Certificate is valid for ${daysLeft} more days, issued by ${cert.issuer.O ?? cert.issuer.CN ?? "Unknown CA"}.`,
      technical_detail: `Expires: ${cert.valid_to}. Subject: ${cert.subject.CN ?? hostname}`,
      remediation: "Enable auto-renewal to ensure the certificate is never allowed to expire.",
      evidence: `Valid to: ${cert.valid_to}. Issuer: ${cert.issuer.O ?? cert.issuer.CN}`,
      grc_control_codes: [],
    });
  }

  // Self-signed certificate check
  const issuerCN = cert.issuer.CN ?? "";
  const subjectCN = cert.subject.CN ?? "";
  const isSelfSigned = issuerCN === subjectCN || cert.issuer.O === cert.subject.O;
  if (isSelfSigned && !issuerCN.toLowerCase().includes("root")) {
    findings.push({
      id: makeFindingId("ssl"),
      title: "SSL certificate appears to be self-signed",
      severity: "high",
      category: CATEGORY,
      description:
        "A self-signed certificate is not trusted by browsers and will cause security warnings for all visitors.",
      technical_detail: `Issuer: ${JSON.stringify(cert.issuer)}. Subject: ${JSON.stringify(cert.subject)}`,
      remediation:
        "Replace the self-signed certificate with one from a trusted Certificate Authority (CA). Free options: Let's Encrypt. Paid options: DigiCert, Comodo, GlobalSign.",
      evidence: `Issuer matches subject: ${issuerCN}`,
      grc_control_codes: mapFindingToControls("self_signed_cert"),
    });
  }

  // Key size
  if (cert.bits && cert.bits < 2048) {
    findings.push({
      id: makeFindingId("ssl"),
      title: `Certificate uses weak key size (${cert.bits}-bit RSA)`,
      severity: "high",
      category: CATEGORY,
      description:
        `The certificate uses a ${cert.bits}-bit RSA key. Keys smaller than 2048 bits are considered weak and may be susceptible to factoring attacks.`,
      technical_detail: `Key bits: ${cert.bits}`,
      remediation:
        "Request a new certificate with at least a 2048-bit RSA key or an ECDSA key (which provides equivalent security at smaller sizes).",
      evidence: `Key size: ${cert.bits} bits`,
      grc_control_codes: mapFindingToControls("weak_tls"),
    });
  }

  // HTTPS redirect check
  const redirects = await checkHttpsRedirect(hostname);
  if (!redirects) {
    findings.push({
      id: makeFindingId("ssl"),
      title: "HTTP does not redirect to HTTPS",
      severity: "high",
      category: CATEGORY,
      description:
        "Your website does not redirect HTTP traffic to HTTPS. Users who access your site via http:// will get an unencrypted connection.",
      technical_detail: `http://${hostname} does not redirect to https://`,
      remediation:
        "Configure your web server to redirect all HTTP (port 80) traffic to HTTPS (port 443) with a 301 permanent redirect. In Apache: use mod_rewrite or Redirect directive. In Nginx: return 301 https://$server_name$request_uri;",
      evidence: `http://${hostname} — no HTTPS redirect`,
      grc_control_codes: mapFindingToControls("no_https_redirect"),
    });
  } else {
    findings.push({
      id: makeFindingId("ssl"),
      title: "HTTP correctly redirects to HTTPS",
      severity: "pass",
      category: CATEGORY,
      description: "All HTTP traffic is redirected to HTTPS.",
      technical_detail: `http://${hostname} → https://${hostname}`,
      remediation: "",
      evidence: "301/302 redirect from HTTP to HTTPS confirmed",
      grc_control_codes: [],
    });
  }

  // Check for HSTS header
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { "User-Agent": SCANNER_USER_AGENT },
      signal: AbortSignal.timeout(8_000),
    });
    const hsts = response.headers.get("strict-transport-security");
    if (!hsts) {
      findings.push({
        id: makeFindingId("ssl"),
        title: "HTTP Strict Transport Security (HSTS) is not enabled",
        severity: "medium",
        category: CATEGORY,
        description:
          "HSTS tells browsers to only use HTTPS for your site, even if a user types http://. Without it, attackers can downgrade connections.",
        technical_detail: "Strict-Transport-Security header not present",
        remediation:
          "Add the HSTS header: Strict-Transport-Security: max-age=31536000; includeSubDomains. Only add this after confirming HTTPS works correctly on all subdomains.",
        evidence: "Strict-Transport-Security header absent",
        grc_control_codes: mapFindingToControls("no_hsts"),
      });
    } else {
      const maxAge = hsts.match(/max-age=(\d+)/)?.[1];
      const maxAgeSecs = parseInt(maxAge ?? "0");
      if (maxAgeSecs < 86400) {
        findings.push({
          id: makeFindingId("ssl"),
          title: "HSTS max-age is too short",
          severity: "low",
          category: CATEGORY,
          description:
            `The HSTS max-age (${maxAgeSecs} seconds) is less than 1 day. Best practice is at least 1 year (31536000 seconds).`,
          technical_detail: `Strict-Transport-Security: ${hsts}`,
          remediation:
            "Increase the HSTS max-age to at least 31536000 (1 year): Strict-Transport-Security: max-age=31536000; includeSubDomains",
          evidence: `Strict-Transport-Security: ${hsts}`,
          grc_control_codes: mapFindingToControls("no_hsts"),
        });
      } else {
        findings.push({
          id: makeFindingId("ssl"),
          title: "HSTS is configured correctly",
          severity: "pass",
          category: CATEGORY,
          description: "HTTP Strict Transport Security is enabled with an appropriate max-age.",
          technical_detail: `Strict-Transport-Security: ${hsts}`,
          remediation: "",
          evidence: `Strict-Transport-Security: ${hsts}`,
          grc_control_codes: [],
        });
      }
    }
  } catch {
    // Ignore HSTS check failures — cert info already flagged
  }

  return findings;
}

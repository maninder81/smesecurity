/**
 * SSL/TLS Deep Analysis — Category 3 of the VA Scanner.
 * Uses Node.js tls module + HTTP checks to assess SSL configuration.
 */

import type { Finding } from "../scan-utils";
import { SCANNER_USER_AGENT, makeFindingId } from "../scan-utils";
import { mapFindingToControls } from "../grc-mapper";
import { checkHttpsRedirect, describeTrustError, inspectTls, renewalThresholds } from "../probe";

const CATEGORY = "SSL/TLS";

export async function checkSslDeep(url: string): Promise<Finding[]> {
  const findings: Finding[] = [];

  let hostname: string;
  try {
    hostname = new URL(url).hostname;
  } catch {
    return [];
  }

  // Get certificate info
  const { cert, trustError, selfSigned, error } = await inspectTls(hostname);

  if (!cert) {
    findings.push({
      id: makeFindingId("ssl"),
      title: "Could not connect to HTTPS on port 443",
      severity: "critical",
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
  const validTo = new Date(cert.valid_to);
  const { urgentDays, soonDays } = renewalThresholds(new Date(cert.valid_from), validTo);
  const daysLeft = Math.floor((validTo.getTime() - Date.now()) / 86_400_000);
  const isExpired = daysLeft < 0;
  if (isExpired) {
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
  } else if (daysLeft < urgentDays) {
    findings.push({
      id: makeFindingId("ssl"),
      title: `SSL certificate expires in ${daysLeft} days — renew URGENTLY`,
      severity: "high",
      category: CATEGORY,
      description:
        `Your SSL certificate expires in ${daysLeft} days. If not renewed, visitors will see security warnings and your site may become inaccessible.`,
      technical_detail: `Certificate valid to: ${cert.valid_to}`,
      remediation:
        "Renew your SSL certificate immediately. Configure auto-renewal to prevent this in future.",
      evidence: `Cert expiry: ${cert.valid_to} (${daysLeft} days)`,
      grc_control_codes: mapFindingToControls("cert_expiring_soon"),
    });
  } else if (daysLeft < soonDays) {
    findings.push({
      id: makeFindingId("ssl"),
      title: `SSL certificate expires in ${daysLeft} days`,
      severity: "low",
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
  if (selfSigned) {
    findings.push({
      id: makeFindingId("ssl"),
      title: "SSL certificate appears to be self-signed",
      severity: "critical",
      category: CATEGORY,
      description:
        "A self-signed certificate is not trusted by browsers and will cause security warnings for all visitors.",
      technical_detail: `Issuer: ${JSON.stringify(cert.issuer)}. Subject: ${JSON.stringify(cert.subject)}`,
      remediation:
        "Replace the self-signed certificate with one from a trusted Certificate Authority (CA). Free options: Let's Encrypt. Paid options: DigiCert, Comodo, GlobalSign.",
      evidence: `Issuer matches subject: ${cert.issuer.CN ?? cert.issuer.O}`,
      grc_control_codes: mapFindingToControls("self_signed_cert"),
    });
  }

  // Any other reason browsers would reject it
  if (trustError && !selfSigned && !isExpired) {
    const incompleteChain = trustError.startsWith("UNABLE_TO_");
    findings.push({
      id: makeFindingId("ssl"),
      title: incompleteChain ? "Certificate chain is incomplete" : "Browsers won't trust this certificate",
      severity: incompleteChain ? "high" : "critical",
      category: CATEGORY,
      description: describeTrustError(trustError),
      technical_detail: `Certificate verification failed: ${trustError}`,
      remediation:
        "Install a certificate that covers this exact address, along with any intermediate certificates your provider supplies.",
      evidence: `Verification error: ${trustError}`,
      grc_control_codes: mapFindingToControls("self_signed_cert"),
    });
  }

  // Key size — RSA only. ECDSA keys are strong at 256 bits and have no modulus.
  if (cert.modulus && cert.bits && cert.bits < 2048) {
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
  const redirect = await checkHttpsRedirect(hostname);
  if (redirect === "none") {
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
      title: redirect === "closed" ? "No unencrypted version of the site" : "HTTP correctly redirects to HTTPS",
      severity: "pass",
      category: CATEGORY,
      description:
        redirect === "closed"
          ? "Nothing answers over plain HTTP, so visitors can only connect securely."
          : "All HTTP traffic is redirected to HTTPS.",
      technical_detail:
        redirect === "closed" ? "HTTP port 80 is closed" : `http://${hostname} redirects to https://`,
      remediation: "",
      evidence: redirect === "closed" ? "HTTP port 80: no response" : "Redirect from HTTP to HTTPS confirmed",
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

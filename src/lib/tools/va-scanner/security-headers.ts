/**
 * Security Headers Analysis — Category 4 of the VA Scanner.
 * Checks HTTP response headers for security best practices.
 */

import type { Finding } from "../scan-utils";
import { SCANNER_USER_AGENT, makeFindingId } from "../scan-utils";
import { mapFindingToControls } from "../grc-mapper";

const CATEGORY = "Security Headers";

export async function checkSecurityHeaders(url: string): Promise<Finding[]> {
  const findings: Finding[] = [];

  let headers: Headers;
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { "User-Agent": SCANNER_USER_AGENT },
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
    });
    headers = response.headers;
  } catch {
    return [
      {
        id: makeFindingId("hdr"),
        title: "Could not retrieve HTTP headers",
        severity: "info",
        category: CATEGORY,
        description: "The server did not respond in time or blocked the request.",
        technical_detail: "HTTP GET request timed out or was rejected.",
        remediation: "Verify the URL is correct and the server is reachable.",
        evidence: "",
        grc_control_codes: [],
      },
    ];
  }

  // 1. Content-Security-Policy
  const csp = headers.get("content-security-policy");
  if (!csp) {
    findings.push({
      id: makeFindingId("hdr"),
      title: "Content-Security-Policy (CSP) header is missing",
      severity: "medium",
      category: CATEGORY,
      description:
        "The Content-Security-Policy header is missing. CSP helps prevent Cross-Site Scripting (XSS) attacks by controlling which resources the browser is allowed to load.",
      technical_detail:
        "No Content-Security-Policy header found in the HTTP response.",
      remediation:
        "Add a Content-Security-Policy header to your web server or application. Start with a restrictive policy and test thoroughly. Example: Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';",
      evidence: "Header not present",
      grc_control_codes: mapFindingToControls("missing_csp"),
    });
  } else {
    const cspLower = csp.toLowerCase();
    if (cspLower.includes("* ") || csp.includes("*'")) {
      findings.push({
        id: makeFindingId("hdr"),
        title: "Content-Security-Policy allows wildcard sources",
        severity: "high",
        category: CATEGORY,
        description:
          "The CSP policy contains a wildcard (*) in a directive that controls script or resource loading, significantly reducing its effectiveness.",
        technical_detail: `CSP value: ${csp.substring(0, 200)}`,
        remediation:
          "Replace wildcard (*) sources with specific, trusted domains. Review your CSP policy and restrict to only the origins your site actually needs.",
        evidence: `CSP: ${csp.substring(0, 200)}`,
        grc_control_codes: mapFindingToControls("missing_csp"),
      });
    } else if (
      cspLower.includes("'unsafe-inline'") ||
      cspLower.includes("'unsafe-eval'")
    ) {
      findings.push({
        id: makeFindingId("hdr"),
        title: "Content-Security-Policy uses unsafe directives",
        severity: "medium",
        category: CATEGORY,
        description:
          "The CSP contains 'unsafe-inline' or 'unsafe-eval', which reduce protection against XSS attacks.",
        technical_detail: `CSP value: ${csp.substring(0, 200)}`,
        remediation:
          "Remove 'unsafe-inline' and 'unsafe-eval' from your CSP. Use nonces or hashes instead for inline scripts.",
        evidence: `CSP: ${csp.substring(0, 200)}`,
        grc_control_codes: mapFindingToControls("missing_csp"),
      });
    } else {
      findings.push({
        id: makeFindingId("hdr"),
        title: "Content-Security-Policy is configured",
        severity: "pass",
        category: CATEGORY,
        description: "A Content-Security-Policy header is present and appears well-configured.",
        technical_detail: `CSP value: ${csp.substring(0, 200)}`,
        remediation: "Continue monitoring and tightening your CSP as needed.",
        evidence: `CSP: ${csp.substring(0, 200)}`,
        grc_control_codes: [],
      });
    }
  }

  // 2. X-Content-Type-Options
  const xcto = headers.get("x-content-type-options");
  if (!xcto || xcto.toLowerCase() !== "nosniff") {
    findings.push({
      id: makeFindingId("hdr"),
      title: "X-Content-Type-Options header is missing or incorrect",
      severity: "low",
      category: CATEGORY,
      description:
        "The X-Content-Type-Options header should be set to 'nosniff' to prevent MIME-type sniffing attacks.",
      technical_detail: `X-Content-Type-Options: ${xcto ?? "not present"}`,
      remediation:
        "Add the header: X-Content-Type-Options: nosniff to all HTTP responses.",
      evidence: xcto ? `X-Content-Type-Options: ${xcto}` : "Header not present",
      grc_control_codes: mapFindingToControls("missing_xcto"),
    });
  } else {
    findings.push({
      id: makeFindingId("hdr"),
      title: "X-Content-Type-Options is correctly set",
      severity: "pass",
      category: CATEGORY,
      description: "The X-Content-Type-Options: nosniff header is present.",
      technical_detail: `X-Content-Type-Options: ${xcto}`,
      remediation: "",
      evidence: `X-Content-Type-Options: ${xcto}`,
      grc_control_codes: [],
    });
  }

  // 3. X-Frame-Options
  const xfo = headers.get("x-frame-options");
  const hasCspFrameAncestors = csp?.toLowerCase().includes("frame-ancestors");
  if (!xfo && !hasCspFrameAncestors) {
    findings.push({
      id: makeFindingId("hdr"),
      title: "X-Frame-Options header is missing (clickjacking risk)",
      severity: "medium",
      category: CATEGORY,
      description:
        "Without X-Frame-Options or CSP frame-ancestors, your site can be embedded in iframes by malicious websites, enabling clickjacking attacks.",
      technical_detail: "Neither X-Frame-Options nor CSP frame-ancestors is present.",
      remediation:
        "Add: X-Frame-Options: SAMEORIGIN to prevent your site from being embedded in iframes on other domains. Or use CSP: frame-ancestors 'self';",
      evidence: "X-Frame-Options header not present",
      grc_control_codes: mapFindingToControls("missing_xfo"),
    });
  }

  // 4. Referrer-Policy
  const rp = headers.get("referrer-policy");
  if (!rp) {
    findings.push({
      id: makeFindingId("hdr"),
      title: "Referrer-Policy header is missing",
      severity: "low",
      category: CATEGORY,
      description:
        "Without a Referrer-Policy, browsers may send the full URL of your pages to third-party sites when users click links, potentially exposing sensitive URL parameters.",
      technical_detail: "Referrer-Policy header not present.",
      remediation:
        "Add: Referrer-Policy: strict-origin-when-cross-origin to your server configuration.",
      evidence: "Header not present",
      grc_control_codes: [],
    });
  }

  // 5. Permissions-Policy
  const pp = headers.get("permissions-policy");
  if (!pp) {
    findings.push({
      id: makeFindingId("hdr"),
      title: "Permissions-Policy header is missing",
      severity: "low",
      category: CATEGORY,
      description:
        "The Permissions-Policy header controls which browser features (camera, microphone, geolocation, etc.) the page can access. Without it, all features are available.",
      technical_detail: "Permissions-Policy header not present.",
      remediation:
        "Add a Permissions-Policy header restricting features your site doesn't need. Example: Permissions-Policy: camera=(), microphone=(), geolocation=()",
      evidence: "Header not present",
      grc_control_codes: [],
    });
  }

  // 6. Server header (version disclosure)
  const server = headers.get("server");
  if (server && /[0-9]/.test(server)) {
    findings.push({
      id: makeFindingId("hdr"),
      title: "Server header reveals version information",
      severity: "low",
      category: CATEGORY,
      description:
        `The Server header discloses the web server software and version (${server}). Attackers can use this to look up known vulnerabilities.`,
      technical_detail: `Server: ${server}`,
      remediation:
        "Configure your web server to hide or obscure the Server header. In Apache: ServerTokens Prod. In Nginx: server_tokens off. In IIS: configure Custom Server Headers.",
      evidence: `Server: ${server}`,
      grc_control_codes: mapFindingToControls("server_version_leak"),
    });
  } else if (server) {
    findings.push({
      id: makeFindingId("hdr"),
      title: "Server header present (no version disclosed)",
      severity: "info",
      category: CATEGORY,
      description:
        "The Server header reveals the server type but not version number — this is acceptable.",
      technical_detail: `Server: ${server}`,
      remediation: "Consider removing the Server header entirely for maximum obscurity.",
      evidence: `Server: ${server}`,
      grc_control_codes: [],
    });
  } else {
    findings.push({
      id: makeFindingId("hdr"),
      title: "Server header is not present (good practice)",
      severity: "pass",
      category: CATEGORY,
      description: "The Server header has been removed, reducing information disclosure.",
      technical_detail: "Server header not present.",
      remediation: "",
      evidence: "Server header absent",
      grc_control_codes: [],
    });
  }

  // 7. X-Powered-By (information disclosure)
  const xpb = headers.get("x-powered-by");
  if (xpb) {
    findings.push({
      id: makeFindingId("hdr"),
      title: "X-Powered-By header reveals technology stack",
      severity: "low",
      category: CATEGORY,
      description:
        `The X-Powered-By header reveals the server-side technology (${xpb}). This helps attackers identify potential vulnerabilities.`,
      technical_detail: `X-Powered-By: ${xpb}`,
      remediation:
        "Remove the X-Powered-By header. In Express.js: app.disable('x-powered-by'). In PHP: header_remove('X-Powered-By'). In ASP.NET: add <httpRuntime enableVersionHeader=\"false\" /> in web.config.",
      evidence: `X-Powered-By: ${xpb}`,
      grc_control_codes: mapFindingToControls("xpoweredby_leak"),
    });
  }

  return findings;
}

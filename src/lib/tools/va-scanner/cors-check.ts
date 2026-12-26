/**
 * CORS Misconfiguration Check — Category 5 of the VA Scanner.
 */

import type { Finding } from "../scan-utils";
import { SCANNER_USER_AGENT, makeFindingId } from "../scan-utils";
import { mapFindingToControls } from "../grc-mapper";

const CATEGORY = "CORS Configuration";

interface CorsTest {
  name: string;
  origin: string;
  findingType: "cors_reflected_origin" | "cors_null_origin" | "cors_wildcard_with_credentials" | "cors_reflected_origin";
  severity: "critical" | "high" | "medium";
}

export async function checkCors(url: string): Promise<Finding[]> {
  const findings: Finding[] = [];

  let hostname: string;
  try {
    hostname = new URL(url).hostname;
  } catch {
    return [];
  }

  const tests: CorsTest[] = [
    {
      name: "Reflected arbitrary origin",
      origin: "https://evil-attacker.com",
      findingType: "cors_reflected_origin",
      severity: "critical",
    },
    {
      name: "Null origin",
      origin: "null",
      findingType: "cors_null_origin",
      severity: "high",
    },
    {
      name: "Subdomain confusion",
      origin: `https://evil.${hostname}`,
      findingType: "cors_reflected_origin",
      severity: "high",
    },
    {
      name: "Origin prefix bypass",
      origin: `https://${hostname}.evil.com`,
      findingType: "cors_reflected_origin",
      severity: "critical",
    },
  ];

  let anyVulnerable = false;
  let responses = 0;

  for (const test of tests) {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Origin: test.origin,
          "User-Agent": SCANNER_USER_AGENT,
        },
        signal: AbortSignal.timeout(6_000),
      });

      responses++;

      const acao = response.headers.get("access-control-allow-origin");
      const acac = response.headers.get("access-control-allow-credentials");

      const isVulnerable =
        acao === test.origin ||
        (acao === "*" && acac === "true") ||
        (test.origin === "null" && acao === "null");

      if (isVulnerable) {
        anyVulnerable = true;
        const withCreds = acac === "true";

        findings.push({
          id: makeFindingId("cors"),
          title: `CORS misconfiguration: ${test.name}`,
          severity: withCreds ? "critical" : test.severity,
          category: CATEGORY,
          description:
            withCreds
              ? `Your server reflects the supplied Origin header (${test.origin}) AND allows credentials. This means any website can make authenticated API requests on behalf of your users — a critical security vulnerability.`
              : `Your server reflects the supplied Origin header (${test.origin}) in the Access-Control-Allow-Origin response. This allows any website to read responses from your server's API endpoints.`,
          technical_detail: `Origin sent: ${test.origin}\nAccess-Control-Allow-Origin: ${acao}\nAccess-Control-Allow-Credentials: ${acac ?? "not set"}`,
          remediation:
            "Configure CORS to only allow specific, trusted origins. Maintain a whitelist of allowed origins and validate the Origin header against it. Never reflect the request Origin back directly. Example allowlist check:\n\nconst ALLOWED_ORIGINS = ['https://yourdomain.com', 'https://app.yourdomain.com'];\nif (ALLOWED_ORIGINS.includes(requestOrigin)) {\n  res.setHeader('Access-Control-Allow-Origin', requestOrigin);\n}",
          evidence: `Access-Control-Allow-Origin: ${acao}${acac ? `\nAccess-Control-Allow-Credentials: ${acac}` : ""}`,
          grc_control_codes: mapFindingToControls(test.findingType),
        });
      }
    } catch {
      // Skip failed CORS tests — server may not support CORS at all
    }
  }

  if (responses === 0) throw new Error("No response to any CORS test");

  // Check for overly permissive wildcard (without credentials — less severe)
  if (!anyVulnerable) {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Origin: "https://any-origin.example.com",
          "User-Agent": SCANNER_USER_AGENT,
        },
        signal: AbortSignal.timeout(6_000),
      });
      const acao = response.headers.get("access-control-allow-origin");
      const acac = response.headers.get("access-control-allow-credentials");

      if (acao === "*" && acac !== "true") {
        findings.push({
          id: makeFindingId("cors"),
          title: "CORS allows all origins (wildcard)",
          severity: "medium",
          category: CATEGORY,
          description:
            "Your server uses Access-Control-Allow-Origin: * which allows any website to read responses from your API. While not exploitable for credentialed requests, it indicates an overly permissive policy.",
          technical_detail: "Access-Control-Allow-Origin: *",
          remediation:
            "Replace the wildcard with specific allowed origins. If the endpoint must be public, the wildcard is acceptable, but review whether any sensitive data is returned.",
          evidence: "Access-Control-Allow-Origin: *",
          grc_control_codes: mapFindingToControls("cors_reflected_origin"),
        });
        anyVulnerable = true;
      }
    } catch {
      // Ignore
    }
  }

  if (!anyVulnerable) {
    findings.push({
      id: makeFindingId("cors"),
      title: "CORS configuration appears secure",
      severity: "pass",
      category: CATEGORY,
      description:
        "No obvious CORS misconfigurations detected. The server does not appear to reflect arbitrary origins.",
      technical_detail: "All tested CORS origin reflection scenarios returned no vulnerable configuration.",
      remediation: "Continue reviewing your CORS policy as your API evolves.",
      evidence: "No reflected origins detected",
      grc_control_codes: [],
    });
  }

  return findings;
}

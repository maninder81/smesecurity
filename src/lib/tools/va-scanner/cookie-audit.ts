/**
 * Cookie Security Audit — Category 7 of the VA Scanner.
 * Inspects Set-Cookie headers for security best practices.
 */

import type { Finding } from "../scan-utils";
import { SCANNER_USER_AGENT, makeFindingId } from "../scan-utils";
import { mapFindingToControls } from "../grc-mapper";

const CATEGORY = "Cookie Security";

const SESSION_COOKIE_PATTERNS = [
  "session",
  "sess",
  "auth",
  "token",
  "jwt",
  "sid",
  "csrf",
  "login",
  "user",
  "account",
  "remember",
  "phpsessid",
  "jsessionid",
  "asp.net_sessionid",
];

function isSessionCookie(name: string): boolean {
  const lower = name.toLowerCase();
  return SESSION_COOKIE_PATTERNS.some((p) => lower.includes(p));
}

interface ParsedCookie {
  name: string;
  value: string;
  secure: boolean;
  httponly: boolean;
  samesite: string | null;
  path: string | null;
  maxage: number | null;
  domain: string | null;
  prefix: string | null;
}

function parseCookieHeader(header: string): ParsedCookie {
  const parts = header.split(";").map((p) => p.trim());
  const [nameValue, ...attrs] = parts;
  const [name, ...valParts] = (nameValue ?? "").split("=");
  const value = valParts.join("=");

  const attrMap: Record<string, string> = {};
  for (const attr of attrs) {
    const [k, v] = attr.split("=");
    attrMap[(k ?? "").toLowerCase().trim()] = (v ?? "").trim();
  }

  const prefix = name.startsWith("__Secure-")
    ? "__Secure-"
    : name.startsWith("__Host-")
      ? "__Host-"
      : null;

  return {
    name: name ?? "",
    value,
    secure: "__Secure" in attrMap || "secure" in attrMap,
    httponly: "httponly" in attrMap,
    samesite: attrMap["samesite"] ?? null,
    path: attrMap["path"] ?? null,
    maxage: attrMap["max-age"] ? parseInt(attrMap["max-age"]) : null,
    domain: attrMap["domain"] ?? null,
    prefix,
  };
}

export async function checkCookies(url: string): Promise<Finding[]> {
  const findings: Finding[] = [];

  // Collect cookies from both the initial redirect chain and final page
  const cookieHeaders: string[] = [];

  try {
    // Follow redirect chain manually to collect all Set-Cookie headers
    let currentUrl = url;
    let redirectCount = 0;

    while (redirectCount < 5) {
      const response = await fetch(currentUrl, {
        method: "GET",
        headers: { "User-Agent": SCANNER_USER_AGENT },
        redirect: "manual",
        signal: AbortSignal.timeout(8_000),
      });

      // Collect all Set-Cookie headers from this response
      response.headers.forEach((value, key) => {
        if (key.toLowerCase() === "set-cookie") {
          cookieHeaders.push(value);
        }
      });

      const location = response.headers.get("location");
      if (
        (response.status === 301 || response.status === 302) &&
        location
      ) {
        currentUrl = new URL(location, currentUrl).toString();
        redirectCount++;
      } else {
        break;
      }
    }
  } catch {
    return [
      {
        id: makeFindingId("cook"),
        title: "Could not retrieve cookies",
        severity: "info",
        category: CATEGORY,
        description: "The server did not respond in time.",
        technical_detail: "Fetch failed or timed out.",
        remediation: "",
        evidence: "",
        grc_control_codes: [],
      },
    ];
  }

  if (cookieHeaders.length === 0) {
    findings.push({
      id: makeFindingId("cook"),
      title: "No cookies set on this page",
      severity: "info",
      category: CATEGORY,
      description:
        "No cookies were set by the server. Cookie security only applies if your application uses cookies.",
      technical_detail: "No Set-Cookie headers found.",
      remediation: "",
      evidence: "No Set-Cookie headers",
      grc_control_codes: [],
    });
    return findings;
  }

  const cookies = cookieHeaders.map(parseCookieHeader);
  const isHttps = url.startsWith("https://");

  for (const cookie of cookies) {
    const sessionLike = isSessionCookie(cookie.name);

    // Secure flag
    if (!cookie.secure && isHttps) {
      findings.push({
        id: makeFindingId("cook"),
        title: `Cookie "${cookie.name}" missing Secure flag`,
        severity: sessionLike ? "medium" : "low",
        category: CATEGORY,
        description:
          sessionLike
            ? `The session-related cookie "${cookie.name}" does not have the Secure flag set. This means it could be sent over unencrypted HTTP connections.`
            : `Cookie "${cookie.name}" is missing the Secure flag.`,
        technical_detail: `Cookie: ${cookie.name}; Secure flag: absent`,
        remediation: `Add the Secure attribute to this cookie: Set-Cookie: ${cookie.name}=...; Secure; ...`,
        evidence: `Set-Cookie: ${cookie.name}=*** (Secure flag missing)`,
        grc_control_codes: mapFindingToControls("session_no_secure"),
      });
    }

    // HttpOnly flag for session cookies
    if (!cookie.httponly && sessionLike) {
      findings.push({
        id: makeFindingId("cook"),
        title: `Session cookie "${cookie.name}" missing HttpOnly flag`,
        severity: "high",
        category: CATEGORY,
        description:
          `The session cookie "${cookie.name}" is accessible to JavaScript. If an XSS vulnerability exists on your site, attackers could steal this cookie and hijack user sessions.`,
        technical_detail: `Cookie: ${cookie.name}; HttpOnly flag: absent`,
        remediation: `Add the HttpOnly attribute: Set-Cookie: ${cookie.name}=...; HttpOnly; ...`,
        evidence: `Set-Cookie: ${cookie.name}=*** (HttpOnly flag missing)`,
        grc_control_codes: mapFindingToControls("session_no_httponly"),
      });
    }

    // SameSite attribute
    if (!cookie.samesite) {
      findings.push({
        id: makeFindingId("cook"),
        title: `Cookie "${cookie.name}" missing SameSite attribute`,
        severity: sessionLike ? "medium" : "low",
        category: CATEGORY,
        description:
          `Cookie "${cookie.name}" has no SameSite attribute. Modern browsers default to Lax, but explicit configuration is recommended to prevent CSRF attacks.`,
        technical_detail: `Cookie: ${cookie.name}; SameSite: not set`,
        remediation: `Add SameSite=Lax (or Strict for maximum security): Set-Cookie: ${cookie.name}=...; SameSite=Lax; ...`,
        evidence: `Set-Cookie: ${cookie.name}=*** (SameSite missing)`,
        grc_control_codes: mapFindingToControls("session_no_samesite"),
      });
    } else if (
      cookie.samesite.toLowerCase() === "none" &&
      !cookie.secure
    ) {
      findings.push({
        id: makeFindingId("cook"),
        title: `Cookie "${cookie.name}" has SameSite=None without Secure`,
        severity: "high",
        category: CATEGORY,
        description:
          `SameSite=None requires the Secure flag. Browsers will reject this cookie.`,
        technical_detail: `Cookie: ${cookie.name}; SameSite=None; Secure: absent`,
        remediation: `Add the Secure attribute: Set-Cookie: ${cookie.name}=...; SameSite=None; Secure`,
        evidence: `Set-Cookie: ${cookie.name}=*** (SameSite=None without Secure)`,
        grc_control_codes: mapFindingToControls("session_no_secure"),
      });
    }
  }

  // If all session cookies are properly secured, add a pass finding
  const sessionCookies = cookies.filter((c) => isSessionCookie(c.name));
  if (sessionCookies.length > 0) {
    const allSecure = sessionCookies.every(
      (c) =>
        (c.secure || !isHttps) &&
        c.httponly &&
        c.samesite !== null
    );
    if (allSecure) {
      findings.push({
        id: makeFindingId("cook"),
        title: "Session cookies are correctly secured",
        severity: "pass",
        category: CATEGORY,
        description:
          "All detected session/authentication cookies have the Secure, HttpOnly, and SameSite attributes set.",
        technical_detail: `Session cookies checked: ${sessionCookies.map((c) => c.name).join(", ")}`,
        remediation: "",
        evidence: `Session cookies: ${sessionCookies.length} checked`,
        grc_control_codes: [],
      });
    }
  }

  return findings;
}

/**
 * Information Disclosure Check — Category 6 of the VA Scanner.
 * Detects server information leakage via error pages, directory listings,
 * HTML comments, and JavaScript source maps.
 */

import type { Finding } from "../scan-utils";
import { SCANNER_USER_AGENT, makeFindingId } from "../scan-utils";
import { mapFindingToControls } from "../grc-mapper";
import { looksLikeHtml } from "../probe";

const CATEGORY = "Information Disclosure";

// ── Helpers ─────────────────────────────────────────────────────────────────

async function fetchText(url: string, timeoutMs = 6_000): Promise<string | null> {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": SCANNER_USER_AGENT },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) return null;
    return await response.text();
  } catch {
    return null;
  }
}

async function fetchWithStatus(
  url: string,
  timeoutMs = 6_000
): Promise<{ status: number; body: string; headers: Headers } | null> {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": SCANNER_USER_AGENT },
      signal: AbortSignal.timeout(timeoutMs),
    });
    const body = await response.text();
    return { status: response.status, body, headers: response.headers };
  } catch {
    return null;
  }
}

// ── Check: 404 error page information leakage ────────────────────────────────

async function check404Disclosure(url: string): Promise<Finding | null> {
  const nonexistentPath = `/this-path-definitely-does-not-exist-${Date.now()}`;
  const result = await fetchWithStatus(`${url}${nonexistentPath}`);
  if (!result) return null;

  const { status, body } = result;

  // We only care about actual 404s
  if (status !== 404) return null;

  // Match server signatures, not bare words: "express" and "rails" appear in ordinary text
  const signatures: [string, RegExp][] = [
    ["Apache", /<address>Apache|\bApache\/\d/i],
    ["nginx", /<center>nginx|\bnginx\/\d/i],
    ["IIS", /Microsoft-IIS|IIS (?:Detailed Error|\d+\.\d)|Internet Information Services/i],
    ["PHP", /\bPHP\/\d/i],
    ["Tomcat", /Apache Tomcat/i],
    ["Express", /<pre>Cannot GET \//],
    ["Rails", /Action Controller: Exception|No route matches \[GET\]/],
    ["Django", /You're seeing this error because you have <code>DEBUG = True/],
    ["Laravel", /Illuminate\\|laravel\/framework/i],
    ["Spring", /Whitelabel Error Page/],
  ];
  const techSignals = signatures.filter(([, pattern]) => pattern.test(body)).map(([name]) => name);

  // Check for stack traces
  const hasStackTrace =
    body.includes("at ") && body.includes(".java:") ||
    body.includes("Traceback (most recent call last)") ||
    body.includes("Stack trace:") ||
    body.includes("Exception in thread") ||
    body.includes("at Object.<anonymous>") ||
    body.includes("NullPointerException") ||
    body.includes("Unhandled exception");

  if (hasStackTrace) {
    return {
      id: makeFindingId("info"),
      title: "Error page leaks stack trace",
      severity: "high",
      category: CATEGORY,
      description:
        "The 404 error page exposes a stack trace, which reveals internal code structure, file paths, and potentially sensitive application logic to attackers.",
      technical_detail: `Stack trace found in HTTP 404 response body for ${url}${nonexistentPath}`,
      remediation:
        "Configure your web framework to use custom error pages that do not include stack traces or internal path details in production. In development environments, stack traces are expected but should be disabled via environment flags (e.g., NODE_ENV=production, DEBUG=false).",
      evidence: `HTTP 404 at ${nonexistentPath}: stack trace detected in response body`,
      grc_control_codes: mapFindingToControls("stack_trace_exposed"),
    };
  }

  if (techSignals.length > 0) {
    return {
      id: makeFindingId("info"),
      title: "Error page reveals server technology",
      severity: "low",
      category: CATEGORY,
      description: `The 404 error page discloses the server technology: ${techSignals.join(", ")}. This helps attackers target known vulnerabilities for this software.`,
      technical_detail: `Technologies identified in 404 body: ${techSignals.join(", ")}`,
      remediation:
        "Configure a custom 404 error page that does not reveal technology names or versions. For Apache, use ErrorDocument 404 /404.html; for nginx, use error_page 404 /404.html.",
      evidence: `HTTP 404 at ${nonexistentPath}: detected [${techSignals.join(", ")}] in body`,
      grc_control_codes: mapFindingToControls("info_disclosure"),
    };
  }

  return null;
}

// ── Check: Directory listing ────────────────────────────────────────────────

async function checkDirectoryListing(url: string): Promise<Finding | null> {
  // Check common paths that might allow directory listing
  const testPaths = ["/images/", "/assets/", "/uploads/", "/files/", "/static/"];

  for (const path of testPaths) {
    const result = await fetchWithStatus(`${url}${path}`);
    if (!result || result.status !== 200) continue;

    const bodyLower = result.body.toLowerCase();
    // Classic Apache/nginx directory listing indicators
    const hasListing =
      bodyLower.includes("index of /") ||
      bodyLower.includes("directory listing for") ||
      (bodyLower.includes("parent directory") && bodyLower.includes("last modified"));

    if (hasListing) {
      return {
        id: makeFindingId("info"),
        title: `Directory listing enabled on ${path}`,
        severity: "medium",
        category: CATEGORY,
        description: `Directory listing is enabled at ${path}. This allows anyone to browse the file structure and potentially download files that should not be publicly accessible.`,
        technical_detail: `HTTP 200 with directory index HTML at ${url}${path}`,
        remediation:
          'Disable directory listing. For Apache, add "Options -Indexes" to your .htaccess or httpd.conf. For nginx, remove or set "autoindex off". Serve a proper index file or return a 403/404 for directory requests.',
        evidence: `GET ${url}${path} → HTTP 200 with directory index`,
        grc_control_codes: mapFindingToControls("directory_listing"),
      };
    }
  }

  return null;
}

// ── Check: HTML comments with sensitive content ─────────────────────────────

async function checkHtmlComments(url: string): Promise<Finding | null> {
  const body = await fetchText(url);
  if (!body) return null;

  const commentRegex = /<!--([\s\S]*?)-->/g;
  const sensitivePatterns = [
    /\b(?:password|passwd|secret|api[_ -]?key|token)\s*[:=]\s*\S/i,
    /\b(?:TODO|FIXME|HACK)\b:/,
    /\b(?:localhost|staging)\b/i,
    /\b(?:127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)\b/,
  ];

  const sensitiveComments: string[] = [];
  let match;

  while ((match = commentRegex.exec(body)) !== null) {
    const comment = match[1].trim();
    if (comment.length < 3) continue; // Skip empty/whitespace comments
    if (sensitivePatterns.some((p) => p.test(comment))) {
      // Truncate long comments for the evidence field
      sensitiveComments.push(comment.slice(0, 120));
      if (sensitiveComments.length >= 5) break; // Cap at 5 examples
    }
  }

  if (sensitiveComments.length === 0) return null;

  return {
    id: makeFindingId("info"),
    title: "HTML source contains sensitive comments",
    severity: "low",
    category: CATEGORY,
    description:
      "The page HTML source contains comments that may reveal internal information such as credentials, internal hostnames, debug details, or developer notes.",
    technical_detail: `Found ${sensitiveComments.length} potentially sensitive HTML comment(s) in page source.`,
    remediation:
      "Remove all developer comments from production HTML. Configure your build pipeline to strip HTML comments (e.g., with html-minifier or similar tools). Review source code for hardcoded values before deploying.",
    evidence: sensitiveComments
      .map((c) => `<!-- ${c.slice(0, 80)}${c.length > 80 ? "..." : ""} -->`)
      .join("\n"),
    grc_control_codes: mapFindingToControls("info_disclosure"),
  };
}

// ── Check: JavaScript source maps ──────────────────────────────────────────

async function checkSourceMaps(url: string): Promise<Finding | null> {
  const body = await fetchText(url);
  if (!body) return null;

  // Find script tags with src attributes
  const scriptRegex = /<script[^>]+src=["']([^"']+)["']/gi;
  const scripts: string[] = [];
  let match;

  while ((match = scriptRegex.exec(body)) !== null) {
    const src = match[1];
    // Focus on JS files from the same origin (relative or same domain)
    if (!src.startsWith("http") || src.startsWith(url)) {
      scripts.push(src.startsWith("http") ? src : `${url}${src.startsWith("/") ? "" : "/"}${src}`);
    }
    if (scripts.length >= 5) break; // Check first 5 scripts
  }

  for (const scriptUrl of scripts) {
    try {
      const resp = await fetch(scriptUrl, {
        headers: { "User-Agent": SCANNER_USER_AGENT },
        signal: AbortSignal.timeout(5_000),
      });
      if (!resp.ok) continue;

      const scriptBody = await resp.text();
      // Check for sourceMappingURL directive
      if (scriptBody.includes("//# sourceMappingURL=")) {
        const mapUrlMatch = scriptBody.match(/\/\/# sourceMappingURL=(.+)$/m);
        const mapRef = mapUrlMatch?.[1] ?? "unknown";

        // Check if the map file is actually accessible
        const mapUrl = mapRef.startsWith("http")
          ? mapRef
          : `${scriptUrl.substring(0, scriptUrl.lastIndexOf("/") + 1)}${mapRef}`;

        const mapResp = await fetch(mapUrl, {
          headers: { "User-Agent": SCANNER_USER_AGENT },
          signal: AbortSignal.timeout(5_000),
        });

        if (mapResp.status === 200 && (await mapResp.text()).includes('"mappings"')) {
          return {
            id: makeFindingId("info"),
            title: "JavaScript source map publicly accessible",
            severity: "medium",
            category: CATEGORY,
            description:
              "A JavaScript source map file is publicly accessible. Source maps allow anyone to reconstruct your original, unminified source code, revealing business logic, API endpoints, and internal implementation details.",
            technical_detail: `Source map found: ${mapUrl} (HTTP ${mapResp.status})`,
            remediation:
              "Remove source maps from production deployments, or configure your web server to block access to *.map files. If you need source maps for debugging, use tools that generate private/authenticated source maps (e.g., Sentry's hidden source maps feature).",
            evidence: `Script: ${scriptUrl}\nSource map: ${mapUrl} → HTTP 200`,
            grc_control_codes: mapFindingToControls("info_disclosure"),
          };
        }
      }
    } catch {
      continue;
    }
  }

  return null;
}

// ── Check: robots.txt disclosure ────────────────────────────────────────────

async function checkRobotsTxt(url: string): Promise<Finding | null> {
  const body = await fetchText(`${url}/robots.txt`);
  if (!body || looksLikeHtml(body, null)) return null;

  const sensitivePathPattern =
    /Disallow:\s*(\/(?:admin|backup|config|private|secret|staging|test|dev|api|internal|dashboard|manage)[^\n]*)/gi;

  const sensitivePaths: string[] = [];
  let match;

  while ((match = sensitivePathPattern.exec(body)) !== null) {
    sensitivePaths.push(match[1].trim());
    if (sensitivePaths.length >= 10) break;
  }

  if (sensitivePaths.length === 0) return null;

  return {
    id: makeFindingId("info"),
    title: "robots.txt reveals sensitive paths",
    severity: "low",
    category: CATEGORY,
    description:
      "The robots.txt file discloses internal paths that may warrant investigation. While robots.txt is meant to guide search engines, its Disallow entries reveal the existence of paths that were intended to remain private.",
    technical_detail: `Found ${sensitivePaths.length} potentially sensitive Disallow entries in robots.txt`,
    remediation:
      "Audit your robots.txt file and remove references to sensitive paths. Relying on robots.txt for security is ineffective since it is publicly visible. Protect sensitive paths with authentication instead.",
    evidence: sensitivePaths.map((p) => `Disallow: ${p}`).join("\n"),
    grc_control_codes: mapFindingToControls("info_disclosure"),
  };
}

// ── Main export ─────────────────────────────────────────────────────────────

export async function checkInfoDisclosure(url: string): Promise<Finding[]> {
  const findings: Finding[] = [];

  // An unreadable page is not a clean result: let the category report "N/A"
  await fetch(url, {
    headers: { "User-Agent": SCANNER_USER_AGENT },
    signal: AbortSignal.timeout(8_000),
  }).then((r) => r.body?.cancel());

  // Run all checks in parallel
  const [errorPage, dirListing, htmlComments, sourceMaps, robotsTxt] =
    await Promise.all([
      check404Disclosure(url),
      checkDirectoryListing(url),
      checkHtmlComments(url),
      checkSourceMaps(url),
      checkRobotsTxt(url),
    ]);

  for (const finding of [errorPage, dirListing, htmlComments, sourceMaps, robotsTxt]) {
    if (finding) findings.push(finding);
  }

  if (findings.length === 0) {
    findings.push({
      id: makeFindingId("info"),
      title: "No information disclosure detected",
      severity: "pass",
      category: CATEGORY,
      description:
        "No significant information disclosure was detected in error pages, directory listings, HTML source, or source maps.",
      technical_detail:
        "Checked: 404 error page, directory listing, HTML comments, JavaScript source maps, robots.txt",
      remediation: "",
      evidence: "All information disclosure checks passed",
      grc_control_codes: [],
    });
  }

  return findings;
}

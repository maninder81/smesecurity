/**
 * Technology Fingerprinting — Category 7 of the VA Scanner.
 * Detects server/CMS/JS technologies from HTTP headers and HTML source,
 * then cross-references with NVD for known CVEs.
 */

import type { Finding } from "../scan-utils";
import { SCANNER_USER_AGENT, makeFindingId } from "../scan-utils";
import { lookupCves } from "../cve-lookup";

const CATEGORY = "Technology Fingerprinting";

export interface Technology {
  name: string;
  version?: string;
  category: "cms" | "server" | "framework" | "library" | "language" | "cdn";
  confidence: "high" | "medium" | "low";
  source: string; // Where it was detected
}

interface TechSignature {
  name: string;
  category: Technology["category"];
  /** HTTP header name → pattern */
  headers?: Record<string, RegExp>;
  /** Pattern to find in HTML body */
  bodyPatterns?: RegExp[];
  /** Pattern that extracts version from the match */
  versionPattern?: RegExp;
  /** How to extract version from header or body match */
  versionSource?: "header" | "body";
  headerVersionKey?: string;
}

const SIGNATURES: TechSignature[] = [
  // ── Web Servers ─────────────────────────────────────────────────────────
  {
    name: "Apache",
    category: "server",
    headers: { server: /apache(?:\/(\d+\.\d+(?:\.\d+)?))?\b/i },
    versionPattern: /apache\/(\d+\.\d+(?:\.\d+)?)/i,
    versionSource: "header",
    headerVersionKey: "server",
  },
  {
    name: "nginx",
    category: "server",
    headers: { server: /nginx(?:\/(\d+\.\d+(?:\.\d+)?))?\b/i },
    versionPattern: /nginx\/(\d+\.\d+(?:\.\d+)?)/i,
    versionSource: "header",
    headerVersionKey: "server",
  },
  {
    name: "Microsoft IIS",
    category: "server",
    headers: { server: /microsoft-iis(?:\/(\d+\.\d+))?\b/i },
    versionPattern: /microsoft-iis\/(\d+\.\d+)/i,
    versionSource: "header",
    headerVersionKey: "server",
  },
  {
    name: "LiteSpeed",
    category: "server",
    headers: { server: /litespeed/i },
  },
  {
    name: "Caddy",
    category: "server",
    headers: { server: /caddy/i },
  },
  {
    name: "Cloudflare",
    category: "cdn",
    headers: { server: /cloudflare/i, "cf-ray": /./i },
  },
  {
    name: "Vercel",
    category: "cdn",
    headers: { "x-vercel-id": /./i },
  },
  {
    name: "Netlify",
    category: "cdn",
    headers: { server: /netlify/i, "x-nf-request-id": /./i },
  },
  {
    name: "AWS CloudFront",
    category: "cdn",
    headers: { "x-amz-cf-id": /./i, "x-amz-cf-pop": /./i },
  },

  // ── CMS ─────────────────────────────────────────────────────────────────
  {
    name: "WordPress",
    category: "cms",
    bodyPatterns: [
      /\/wp-content\//i,
      /\/wp-includes\//i,
      /<meta name=["']generator["'] content=["']WordPress ?([\d.]+)?["']/i,
    ],
    versionPattern: /WordPress ([\d.]+)/i,
    versionSource: "body",
  },
  {
    name: "Drupal",
    category: "cms",
    headers: { "x-generator": /drupal/i },
    bodyPatterns: [/\/sites\/default\/files\//i, /Drupal\.settings/i],
  },
  {
    name: "Joomla",
    category: "cms",
    bodyPatterns: [/\/media\/jui\//i, /<meta name=["']generator["'] content=["']Joomla/i],
  },
  {
    name: "Shopify",
    category: "cms",
    bodyPatterns: [/cdn\.shopify\.com/i, /Shopify\.theme/i],
    headers: { "x-shopify-stage": /./i },
  },
  {
    name: "Magento",
    category: "cms",
    bodyPatterns: [/\/skin\/frontend\//i, /Mage\.Cookies/i],
  },
  {
    name: "Wix",
    category: "cms",
    bodyPatterns: [/static\.wixstatic\.com/i, /wixpress\.com/i],
  },
  {
    name: "Squarespace",
    category: "cms",
    bodyPatterns: [/static\.squarespace\.com/i, /squarespace-cdn\.com/i],
  },

  // ── Frameworks ───────────────────────────────────────────────────────────
  {
    name: "PHP",
    category: "language",
    headers: { "x-powered-by": /php(?:\/(\d+\.\d+(?:\.\d+)?))?\b/i },
    versionPattern: /php\/(\d+\.\d+(?:\.\d+)?)/i,
    versionSource: "header",
    headerVersionKey: "x-powered-by",
  },
  {
    name: "ASP.NET",
    category: "framework",
    headers: { "x-powered-by": /asp\.net/i, "x-aspnet-version": /./i },
    versionPattern: /(\d+\.\d+(?:\.\d+)?)/i,
    versionSource: "header",
    headerVersionKey: "x-aspnet-version",
  },
  {
    name: "Ruby on Rails",
    category: "framework",
    headers: { "x-powered-by": /phusion passenger/i, server: /passenger/i },
    bodyPatterns: [/csrfParam/i, /rails-ujs/i],
  },
  {
    name: "Django",
    category: "framework",
    bodyPatterns: [/csrfmiddlewaretoken/i, /django/i],
  },
  {
    name: "Laravel",
    category: "framework",
    bodyPatterns: [/laravel_session/i, /\/vendor\/laravel/i],
  },
  {
    name: "Express.js",
    category: "framework",
    headers: { "x-powered-by": /express/i },
  },
  {
    name: "Next.js",
    category: "framework",
    headers: { "x-powered-by": /next\.js/i },
    bodyPatterns: [/__NEXT_DATA__/i, /_next\/static/i],
  },

  // ── JavaScript Libraries ─────────────────────────────────────────────────
  {
    name: "jQuery",
    category: "library",
    bodyPatterns: [/jquery(?:\.min)?\.js(?:\?ver=([\d.]+))?/i, /jquery\/([\d.]+)\/jquery/i],
    versionPattern: /jquery(?:\.min)?\.js\?ver=([\d.]+)/i,
    versionSource: "body",
  },
  {
    name: "React",
    category: "library",
    bodyPatterns: [/react(?:\.min)?\.js/i, /react-dom/i, /__reactFiber/i],
  },
  {
    name: "Vue.js",
    category: "library",
    bodyPatterns: [/vue(?:\.min)?\.js/i, /__vue_app__/i, /v-bind:/i],
  },
  {
    name: "Angular",
    category: "library",
    bodyPatterns: [/angular(?:\.min)?\.js/i, /ng-app/i, /ng-version/i],
  },
  {
    name: "Bootstrap",
    category: "library",
    bodyPatterns: [/bootstrap(?:\.min)?\.js/i, /bootstrap(?:\.min)?\.css/i],
  },
];

// ── Fingerprint engine ──────────────────────────────────────────────────────

function detectFromHeaders(
  headers: Headers,
  sig: TechSignature
): Technology | null {
  if (!sig.headers) return null;

  for (const [headerName, pattern] of Object.entries(sig.headers)) {
    const headerValue = headers.get(headerName);
    if (!headerValue) continue;

    if (pattern.test(headerValue)) {
      let version: string | undefined;
      if (sig.versionSource === "header" && sig.versionPattern && sig.headerVersionKey) {
        const vMatch = sig.versionPattern.exec(headers.get(sig.headerVersionKey) ?? "");
        version = vMatch?.[1];
      }
      return {
        name: sig.name,
        version,
        category: sig.category,
        confidence: "high",
        source: `HTTP header: ${headerName}`,
      };
    }
  }
  return null;
}

function detectFromBody(body: string, sig: TechSignature): Technology | null {
  if (!sig.bodyPatterns) return null;

  for (const pattern of sig.bodyPatterns) {
    const match = pattern.exec(body);
    if (match) {
      let version: string | undefined;
      if (sig.versionSource === "body" && sig.versionPattern) {
        const vMatch = sig.versionPattern.exec(body);
        version = vMatch?.[1];
      }
      return {
        name: sig.name,
        version,
        category: sig.category,
        confidence: "medium",
        source: `HTML body pattern: ${pattern.source.slice(0, 60)}`,
      };
    }
  }
  return null;
}

// ── CVE lookup for detected technologies ────────────────────────────────────

async function buildCveFindings(technologies: Technology[]): Promise<Finding[]> {
  const findings: Finding[] = [];

  // Only look up CVEs for technologies with known names and optionally versions
  const techsToCheck = technologies.filter(
    (t) => t.category !== "cdn" && t.confidence !== "low"
  );

  // Sequential lookups to respect NVD rate limits
  for (const tech of techsToCheck.slice(0, 6)) {
    try {
      const cves = await lookupCves(tech.name, tech.version ?? "");
      if (cves.length === 0) continue;

      const topCve = cves[0];
      const isCritical = topCve.cvss_score >= 9.0;
      const severity = isCritical ? "critical" : topCve.cvss_score >= 7.0 ? "high" : "medium";

      findings.push({
        id: makeFindingId("cve"),
        title: `${tech.name}${tech.version ? ` ${tech.version}` : ""} — ${cves.length} known CVE${cves.length > 1 ? "s" : ""} (top: ${topCve.id})`,
        severity,
        category: CATEGORY,
        description:
          `${tech.name}${tech.version ? ` version ${tech.version}` : ""} was detected on this server. This software has ${cves.length} known CVE(s) matching your version. The highest severity CVE is ${topCve.id} (CVSS ${topCve.cvss_score}): ${topCve.summary}`,
        technical_detail:
          `Technology: ${tech.name} ${tech.version ?? "(version unknown)"}\nDetection: ${tech.source}\nTop CVEs: ${cves.map((c) => `${c.id} (CVSS ${c.cvss_score})`).join(", ")}`,
        remediation:
          `Update ${tech.name} to the latest stable version. Review the CVE advisories and apply available patches. Consider subscribing to security mailing lists for ${tech.name} to receive timely vulnerability notifications.`,
        evidence:
          `Detected: ${tech.name} ${tech.version ?? ""} via ${tech.source}\nCVEs: ${cves.map((c) => c.id).join(", ")}`,
        cve_ids: cves.map((c) => c.id),
        cvss_score: topCve.cvss_score,
        grc_control_codes: ["CIS-02", "CI-01", "CE-SW-01"],
      });
    } catch {
      // CVE lookup failed — skip silently
    }
  }

  return findings;
}

// ── Main export ──────────────────────────────────────────────────────────────

export interface TechFingerprintResult {
  technologies: Technology[];
  findings: Finding[];
}

export async function checkTechFingerprint(url: string): Promise<TechFingerprintResult> {
  const technologies: Technology[] = [];

  try {
    const response = await fetch(url, {
      headers: { "User-Agent": SCANNER_USER_AGENT },
      signal: AbortSignal.timeout(10_000),
    });

    const body = await response.text();
    const headers = response.headers;

    // Run all signatures
    for (const sig of SIGNATURES) {
      // Check headers first (higher confidence)
      const fromHeader = detectFromHeaders(headers, sig);
      if (fromHeader) {
        // Avoid duplicates
        if (!technologies.some((t) => t.name === fromHeader.name)) {
          technologies.push(fromHeader);
        }
        continue;
      }

      // Check body
      const fromBody = detectFromBody(body, sig);
      if (fromBody) {
        if (!technologies.some((t) => t.name === fromBody.name)) {
          technologies.push(fromBody);
        }
      }
    }
  } catch {
    // Cannot fingerprint — return empty
    return { technologies: [], findings: [] };
  }

  // Look up CVEs for identified technologies
  const cveFindings = await buildCveFindings(technologies);

  const findings: Finding[] = [];

  // If technologies were detected, produce a summary finding
  if (technologies.length > 0) {
    const serverTechs = technologies.filter((t) => t.category === "server");
    const versionDisclosed = serverTechs.some((t) => t.version);

    if (versionDisclosed) {
      findings.push({
        id: makeFindingId("tech"),
        title: "Server version disclosed in HTTP headers",
        severity: "low",
        category: CATEGORY,
        description:
          `The server is advertising its software version in HTTP response headers (${serverTechs.map((t) => `${t.name} ${t.version ?? ""}`).join(", ")}). This helps attackers identify exploitable vulnerabilities without any active scanning.`,
        technical_detail:
          `Detected via Server/X-Powered-By headers: ${serverTechs.map((t) => `${t.name}/${t.version}`).join(", ")}`,
        remediation:
          "Configure your web server to suppress version information. For Apache: use ServerTokens Prod and ServerSignature Off. For nginx: use server_tokens off. For IIS: use URLScan or remove the Server header via web.config.",
        evidence: serverTechs.map((t) => `${t.name}: ${t.version}`).join(", "),
        grc_control_codes: ["CIS-02", "CI-17"],
      });
    }

    findings.push(...cveFindings);
  }

  if (findings.length === 0 && technologies.length === 0) {
    findings.push({
      id: makeFindingId("tech"),
      title: "No technology fingerprinting signals detected",
      severity: "pass",
      category: CATEGORY,
      description:
        "The server does not expose obvious technology signatures in HTTP headers or page source. This reduces the attack surface for targeted exploits.",
      technical_detail: "No technology signatures matched in headers or body.",
      remediation: "",
      evidence: "No technology signatures detected",
      grc_control_codes: [],
    });
  }

  return { technologies, findings };
}

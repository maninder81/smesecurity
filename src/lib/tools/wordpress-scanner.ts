/**
 * WordPress Security Scanner — Tool 10.
 * Detects WordPress installations and audits for common security issues.
 */

import { SCANNER_USER_AGENT, makeFindingId, calculateGrade } from "./scan-utils";
import type { Finding, GradeResult } from "./scan-utils";
import { assertSiteReachable, looksLikeHtml, readSnippet } from "./probe";

// ── Types ────────────────────────────────────────────────────────────────────

export interface WPPlugin {
  slug: string;
  path: string;
  detected: boolean;
}

export interface WPScanResult {
  isWordPress: boolean;
  version: string | null;
  grade: string;
  score: number;
  plugins: WPPlugin[];
  themes: string[];
  findings: Finding[];
}

const CATEGORY = "WordPress Security";

// ── Top 50 WordPress plugins to probe ────────────────────────────────────────

const COMMON_PLUGINS = [
  "woocommerce", "elementor", "contact-form-7", "wordpress-seo", "wordfence",
  "akismet", "wpforms-lite", "jetpack", "all-in-one-seo-pack", "really-simple-ssl",
  "limit-login-attempts-reloaded", "all-in-one-wp-migration", "w3-total-cache",
  "wp-super-cache", "updraftplus", "wp-mail-smtp", "wp-rocket", "sucuri-scanner",
  "better-wp-security", "duplicate-page", "classic-editor", "tinymce-advanced",
  "advanced-custom-fields", "tablepress", "ninja-forms", "bbpress",
  "buddypress", "the-events-calendar", "easy-digital-downloads", "wc-multistore",
];

// ── Helpers ──────────────────────────────────────────────────────────────────

async function fetchHead(url: string): Promise<{ status: number; headers: Headers } | null> {
  try {
    const r = await fetch(url, {
      method: "HEAD",
      headers: { "User-Agent": SCANNER_USER_AGENT },
      redirect: "manual",
      signal: AbortSignal.timeout(5_000),
    });
    return { status: r.status, headers: r.headers };
  } catch {
    return null;
  }
}

async function fetchGet(url: string, timeoutMs = 8_000): Promise<{ status: number; body: string; headers: Headers } | null> {
  try {
    const r = await fetch(url, {
      headers: { "User-Agent": SCANNER_USER_AGENT },
      signal: AbortSignal.timeout(timeoutMs),
    });
    return { status: r.status, body: await readSnippet(r, 1_048_576), headers: r.headers };
  } catch {
    return null;
  }
}

// ── Detection ────────────────────────────────────────────────────────────────

async function detectWordPress(url: string): Promise<{ detected: boolean; version: string | null }> {
  const home = await fetchGet(url, 8_000);
  const version =
    home?.body.match(/<meta name=["']generator["'] content=["']WordPress ([\d.]+)/i)?.[1] ?? null;

  // Check 1: the home page loads WordPress files
  if (version || /(?:src|href)=["'][^"']*\/wp-(?:content|includes)\//i.test(home?.body ?? "")) {
    return { detected: true, version };
  }

  // Check 2: a genuine login form. A 200 alone proves nothing: some sites answer every address.
  const login = await fetchGet(`${url}/wp-login.php`, 6_000);
  if (login?.status === 200 && /id=["']loginform["']|name=["']wp-submit["']/i.test(login.body)) {
    return { detected: true, version };
  }

  return { detected: false, version: null };
}

// ── Security checks ──────────────────────────────────────────────────────────

async function checkUserEnumeration(url: string, findings: Finding[]) {
  // Check /wp-json/wp/v2/users
  const jsonApi = await fetchGet(`${url}/wp-json/wp/v2/users`, 5_000);
  if (jsonApi && jsonApi.status === 200 && /^\s*\[\s*\{[\s\S]*"slug"\s*:/.test(jsonApi.body)) {
    findings.push({
      id: makeFindingId("wp"),
      title: "WordPress REST API exposes user list",
      severity: "medium",
      category: CATEGORY,
      description: "The WordPress REST API /wp/v2/users endpoint is publicly accessible, exposing usernames that could be used in brute-force attacks.",
      technical_detail: `GET ${url}/wp-json/wp/v2/users → HTTP 200 with user data`,
      remediation: "Disable the users endpoint for unauthenticated requests. Add to functions.php: add_filter('rest_endpoints', function($endpoints) { if (isset($endpoints[\'/wp/v2/users\'])) { unset($endpoints[\'/wp/v2/users\']); } return $endpoints; });",
      evidence: `GET /wp-json/wp/v2/users → HTTP 200`,
      grc_control_codes: ["CIS-05", "CE-IAM-01"],
    });
    return;
  }

  // Check /?author=1 redirect
  const authorEnum = await fetchHead(`${url}/?author=1`);
  if (authorEnum && authorEnum.status === 301) {
    const location = authorEnum.headers.get("location") ?? "";
    if (location.includes("/author/")) {
      findings.push({
        id: makeFindingId("wp"),
        title: "WordPress author parameter exposes usernames",
        severity: "low",
        category: CATEGORY,
        description: `Accessing /?author=1 redirects to ${location}, revealing a WordPress username.`,
        technical_detail: `GET /?author=1 → HTTP 301 → ${location}`,
        remediation: "Add a redirect rule to block /?author= requests, or use a plugin like Stop User Enumeration.",
        evidence: `/?author=1 → ${location}`,
        grc_control_codes: ["CIS-05"],
      });
    }
  }
}

async function checkXmlRpc(url: string, findings: Finding[]) {
  // WordPress answers a plain visit with this message (HTTP 405) when XML-RPC is on
  const xmlrpc = await fetchGet(`${url}/xmlrpc.php`, 5_000);
  if (xmlrpc?.body.includes("XML-RPC server accepts POST requests only")) {
    findings.push({
      id: makeFindingId("wp"),
      title: "WordPress XML-RPC is enabled",
      severity: "medium",
      category: CATEGORY,
      description: "WordPress XML-RPC is publicly accessible. This legacy API can be abused for brute-force attacks using the multicall method and can be used for DDoS amplification.",
      technical_detail: `GET ${url}/xmlrpc.php → XML-RPC server responded`,
      remediation: "Disable XML-RPC if not needed. Add to .htaccess: <Files xmlrpc.php> deny from all </Files>. Or use the Disable XML-RPC plugin.",
      evidence: `GET /xmlrpc.php → XML-RPC server responded`,
      grc_control_codes: ["CIS-06", "CE-FW-03"],
    });
  }
}

async function checkDebugLog(url: string, findings: Finding[]) {
  const debugLog = await fetchGet(`${url}/wp-content/debug.log`, 5_000);
  if (
    debugLog?.status === 200 &&
    !looksLikeHtml(debugLog.body, debugLog.headers.get("content-type")) &&
    /^\[\d{2}-\w{3}-\d{4}|PHP (?:Notice|Warning|Deprecated|Fatal|Parse)/m.test(debugLog.body)
  ) {
    findings.push({
      id: makeFindingId("wp"),
      title: "WordPress debug.log is publicly accessible",
      severity: "high",
      category: CATEGORY,
      description: "The WordPress debug log is publicly accessible and may contain sensitive information including database errors, file paths, and application secrets.",
      technical_detail: `GET ${url}/wp-content/debug.log → HTTP 200 (${debugLog.body.length} bytes)`,
      remediation: "Move the debug log outside the web root, or add deny rules in .htaccess: <Files debug.log> deny from all </Files>. Disable WP_DEBUG_LOG in production.",
      evidence: `GET /wp-content/debug.log → HTTP 200`,
      grc_control_codes: ["CIS-03", "CE-LOG-01"],
    });
  }
}

async function checkVersionDisclosure(version: string | null, url: string, findings: Finding[]) {
  if (!version) {
    // Check readme.html for version
    const readme = await fetchGet(`${url}/readme.html`, 5_000);
    if (readme && readme.status === 200 && /<title>\s*WordPress/i.test(readme.body)) {
      findings.push({
        id: makeFindingId("wp"),
        title: "WordPress readme.html is publicly accessible",
        severity: "low",
        category: CATEGORY,
        description: "WordPress readme.html reveals the WordPress version to anyone who views it.",
        technical_detail: `GET ${url}/readme.html → HTTP 200`,
        remediation: "Delete or restrict access to readme.html, license.txt, and wp-config-sample.php.",
        evidence: `GET /readme.html → HTTP 200`,
        grc_control_codes: ["CIS-02"],
      });
    }
    return;
  }

  findings.push({
    id: makeFindingId("wp"),
    title: `WordPress version ${version} is disclosed`,
    severity: "low",
    category: CATEGORY,
    description: `WordPress version ${version} is visible in the page source (generator meta tag). This helps attackers identify applicable vulnerabilities.`,
    technical_detail: `<meta name="generator" content="WordPress ${version}">`,
    remediation: "Remove the generator meta tag by adding to functions.php: remove_action('wp_head', 'wp_generator');",
    evidence: `Generator meta tag: WordPress ${version}`,
    grc_control_codes: ["CIS-02"],
  });
}

async function checkPlugins(url: string, findings: Finding[]): Promise<WPPlugin[]> {
  const detected: WPPlugin[] = [];

  // Check plugins in batches of 8
  const BATCH = 8;
  for (let i = 0; i < COMMON_PLUGINS.length; i += BATCH) {
    const batch = COMMON_PLUGINS.slice(i, i + BATCH);
    const results = await Promise.all(
      batch.map(async (slug) => {
        const path = `/wp-content/plugins/${slug}/readme.txt`;
        const r = await fetchGet(`${url}${path}`, 5_000);
        return {
          slug,
          path,
          detected: r?.status === 200 && /^\s*=== .+ ===|^Stable tag:/im.test(r.body),
        };
      })
    );
    for (const r of results) {
      if (r.detected) detected.push(r);
    }
    if (i + BATCH < COMMON_PLUGINS.length) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }

  if (detected.length > 0) {
    findings.push({
      id: makeFindingId("wp"),
      title: `${detected.length} WordPress plugin${detected.length > 1 ? "s" : ""} detected`,
      severity: "info",
      category: CATEGORY,
      description: `Detected plugins via readme.txt: ${detected.map((p) => p.slug).join(", ")}. Ensure all plugins are kept up to date and unused plugins are deactivated and deleted.`,
      technical_detail: detected.map((p) => `${p.slug}: ${p.path}`).join("\n"),
      remediation: "Keep all plugins updated. Remove deactivated plugins. Use the Site Health tool in WordPress admin to check for outdated components.",
      evidence: detected.map((p) => `${p.path} → HTTP 200`).join("\n"),
      grc_control_codes: ["CIS-02", "CE-SW-01"],
    });
  }

  return detected;
}

async function checkLoginPage(url: string, findings: Finding[]) {
  const loginPage = await fetchGet(`${url}/wp-login.php`, 6_000);
  if (!loginPage || loginPage.status !== 200) return;

  // Check if login page is accessible (it will be for most sites)
  findings.push({
    id: makeFindingId("wp"),
    title: "WordPress admin login page is publicly accessible",
    severity: "info",
    category: CATEGORY,
    description: "The WordPress login page (/wp-login.php) is publicly accessible. Consider restricting access by IP address or implementing two-factor authentication.",
    technical_detail: `GET ${url}/wp-login.php → HTTP 200`,
    remediation: "Implement: (1) Two-factor authentication plugin (2) IP restriction via .htaccess (3) Login page URL obfuscation via a security plugin (4) CAPTCHA on the login form.",
    evidence: `GET /wp-login.php → HTTP 200`,
    grc_control_codes: ["CIS-05", "CE-IAM-02"],
  });
}

// ── Main export ──────────────────────────────────────────────────────────────

export async function scanWordPress(url: string): Promise<WPScanResult> {
  await assertSiteReachable(url);
  const { detected, version } = await detectWordPress(url);

  if (!detected) {
    return {
      isWordPress: false,
      version: null,
      grade: "N/A",
      score: 0,
      plugins: [],
      themes: [],
      findings: [
        {
          id: makeFindingId("wp"),
          title: "WordPress not detected",
          severity: "info",
          category: CATEGORY,
          description: "WordPress was not detected at this URL. If this is a WordPress site, try the root domain URL.",
          technical_detail: "No WordPress login form, generator tag or theme files were found.",
          remediation: "",
          evidence: "No WordPress signatures detected",
          grc_control_codes: [],
        },
      ],
    };
  }

  const findings: Finding[] = [];

  // Run all checks in parallel
  const [plugins] = await Promise.all([
    checkPlugins(url, findings),
    checkVersionDisclosure(version, url, findings),
    checkXmlRpc(url, findings),
    checkDebugLog(url, findings),
    checkUserEnumeration(url, findings),
    checkLoginPage(url, findings),
  ]);

  // Pass finding if few issues
  const seriousFindings = findings.filter(
    (f) => f.severity === "critical" || f.severity === "high" || f.severity === "medium"
  );
  if (seriousFindings.length === 0) {
    findings.push({
      id: makeFindingId("wp"),
      title: "WordPress security configuration looks good",
      severity: "pass",
      category: CATEGORY,
      description: "No critical or high-severity WordPress security issues were detected.",
      technical_detail: "All WordPress security checks passed.",
      remediation: "",
      evidence: "WordPress security audit: no major issues found",
      grc_control_codes: [],
    });
  }

  const { grade, score }: GradeResult = calculateGrade(findings);

  return {
    isWordPress: true,
    version,
    grade,
    score,
    plugins,
    themes: [],
    findings,
  };
}

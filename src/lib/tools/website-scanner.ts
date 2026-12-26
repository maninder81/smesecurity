import {
  assertSiteReachable,
  checkHttpsRedirect,
  fetchHeadersInsecure,
  inspectTls,
  renewalThresholds,
} from "./probe";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ScanResult {
  ssl: {
    valid: boolean;
    issuer: string;
    expiryDate: string;
    daysUntilExpiry: number;
    grade: "pass" | "warn" | "fail";
  };
  headers: {
    name: string;
    found: boolean;
    value?: string;
    grade: "pass" | "warn" | "fail";
    recommendation: string;
  }[];
  https: {
    enforced: boolean;
    grade: "pass" | "fail";
  };
  server: {
    software?: string;
    poweredBy?: string;
    exposed: boolean;
  };
  overallScore: number;
  overallGrade: string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const TIMEOUT = 10_000;
/** Checks that may retry or follow redirects need longer than one request. */
const CHECK_TIMEOUT = 25_000;

/** Normalise a user-supplied URL to an HTTPS origin. */
function normaliseUrl(raw: string): URL {
  let cleaned = raw.trim();
  if (!/^https?:\/\//i.test(cleaned)) {
    cleaned = `https://${cleaned}`;
  }
  return new URL(cleaned);
}

/** Wrap a promise with a timeout. */
function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
    promise.then(
      (v) => {
        clearTimeout(timer);
        resolve(v);
      },
      (e) => {
        clearTimeout(timer);
        reject(e);
      },
    );
  });
}

// ---------------------------------------------------------------------------
// 1. SSL / TLS check
// ---------------------------------------------------------------------------

interface SSLResult {
  valid: boolean;
  issuer: string;
  expiryDate: string;
  daysUntilExpiry: number;
  grade: "pass" | "warn" | "fail";
}

async function checkSSL(hostname: string): Promise<SSLResult> {
  const { cert, trustError } = await inspectTls(hostname);
  if (!cert) {
    return { valid: false, issuer: "Unknown", expiryDate: "Unknown", daysUntilExpiry: 0, grade: "fail" };
  }

  const expiryDate = new Date(cert.valid_to);
  const daysUntilExpiry = Math.floor((expiryDate.getTime() - Date.now()) / 86_400_000);
  const { soonDays } = renewalThresholds(new Date(cert.valid_from), expiryDate);
  const issuer = cert.issuer?.O || cert.issuer?.CN || "Unknown";
  const valid = !trustError && expiryDate.getTime() > Date.now();

  return {
    valid,
    issuer: Array.isArray(issuer) ? issuer[0] : issuer,
    expiryDate: expiryDate.toISOString().split("T")[0],
    daysUntilExpiry: Math.max(daysUntilExpiry, 0),
    grade: !valid ? "fail" : daysUntilExpiry < soonDays ? "warn" : "pass",
  };
}

// ---------------------------------------------------------------------------
// 2. Security headers check
// ---------------------------------------------------------------------------

interface HeaderCheck {
  name: string;
  found: boolean;
  value?: string;
  grade: "pass" | "warn" | "fail";
  recommendation: string;
}

const HEADER_DEFINITIONS: {
  header: string;
  name: string;
  recommendation: string;
  required: boolean;
}[] = [
  {
    header: "content-security-policy",
    name: "Content-Security-Policy",
    recommendation:
      "Add a Content-Security-Policy header to control which resources the browser is allowed to load, reducing the risk of XSS and data-injection attacks.",
    required: true,
  },
  {
    header: "x-content-type-options",
    name: "X-Content-Type-Options",
    recommendation:
      'Set X-Content-Type-Options to "nosniff" to prevent the browser from MIME-sniffing the content type, which helps avoid drive-by downloads.',
    required: true,
  },
  {
    header: "x-frame-options",
    name: "X-Frame-Options",
    recommendation:
      'Set X-Frame-Options to "DENY" or "SAMEORIGIN" to prevent your site from being embedded in iframes, protecting against clickjacking attacks.',
    required: true,
  },
  {
    header: "strict-transport-security",
    name: "Strict-Transport-Security",
    recommendation:
      'Add a Strict-Transport-Security header (e.g. "max-age=31536000; includeSubDomains") to ensure browsers always connect via HTTPS.',
    required: true,
  },
  {
    header: "referrer-policy",
    name: "Referrer-Policy",
    recommendation:
      'Set a Referrer-Policy header (e.g. "strict-origin-when-cross-origin") to control how much referrer information is sent with requests.',
    required: false,
  },
  {
    header: "permissions-policy",
    name: "Permissions-Policy",
    recommendation:
      "Add a Permissions-Policy header to restrict which browser features (camera, microphone, geolocation, etc.) your site can use.",
    required: false,
  },
  {
    header: "x-xss-protection",
    name: "X-XSS-Protection",
    recommendation:
      'While modern browsers rely on CSP, setting X-XSS-Protection to "1; mode=block" provides an extra layer of defence for older browsers.',
    required: false,
  },
];

async function checkHeaders(url: URL): Promise<{
  headers: HeaderCheck[];
  serverSoftware?: string;
  poweredBy?: string;
}> {
  let responseHeaders: Headers;
  try {
    const res = await fetch(url.toString(), {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT),
    });
    responseHeaders = res.headers;
  } catch {
    // Usually an invalid certificate: the SSL check reports it, so still read the headers.
    // A site with no HTTPS at all sends no secure headers.
    responseHeaders = await fetchHeadersInsecure(url.toString()).catch(() => new Headers());
  }

  const headerResults: HeaderCheck[] = HEADER_DEFINITIONS.map((def) => {
    const value = responseHeaders.get(def.header) ?? undefined;
    const found = value !== undefined;

    let grade: "pass" | "warn" | "fail";
    if (found) {
      grade = "pass";
    } else if (def.required) {
      grade = "fail";
    } else {
      grade = "warn";
    }

    return {
      name: def.name,
      found,
      value,
      grade,
      recommendation: found
        ? `${def.name} is correctly configured.`
        : def.recommendation,
    };
  });

  return {
    headers: headerResults,
    serverSoftware: responseHeaders.get("server") ?? undefined,
    poweredBy: responseHeaders.get("x-powered-by") ?? undefined,
  };
}

// ---------------------------------------------------------------------------
// 3. HTTPS enforcement (does HTTP redirect to HTTPS?)
// ---------------------------------------------------------------------------

interface HTTPSResult {
  enforced: boolean;
  grade: "pass" | "fail";
}

async function checkHTTPSRedirect(hostname: string): Promise<HTTPSResult> {
  // A closed port 80 means there is no insecure version, so it counts as enforced
  const enforced = (await checkHttpsRedirect(hostname)) !== "none";
  return { enforced, grade: enforced ? "pass" : "fail" };
}

// ---------------------------------------------------------------------------
// Score calculation
// ---------------------------------------------------------------------------

function calculateScore(
  ssl: SSLResult,
  headers: HeaderCheck[],
  httpsResult: HTTPSResult,
  serverExposed: boolean,
): { score: number; grade: string } {
  let score = 0;
  const maxScore = 100;

  // SSL: 30 points
  if (ssl.grade === "pass") score += 30;
  else if (ssl.grade === "warn") score += 15;

  // Headers: 50 points total, split evenly
  const headerPoints = 50 / headers.length;
  for (const h of headers) {
    if (h.grade === "pass") score += headerPoints;
    else if (h.grade === "warn") score += headerPoints * 0.5;
  }

  // HTTPS enforcement: 15 points
  if (httpsResult.grade === "pass") score += 15;

  // Server exposure penalty: -5 points
  if (serverExposed) score -= 5;

  // Browsers warn visitors away from a site with an invalid certificate
  if (ssl.grade === "fail") score = Math.min(score, 39);

  score = Math.max(0, Math.min(maxScore, Math.round(score)));

  let grade: string;
  if (score >= 95) grade = "A+";
  else if (score >= 85) grade = "A";
  else if (score >= 75) grade = "B";
  else if (score >= 60) grade = "C";
  else if (score >= 40) grade = "D";
  else grade = "F";

  return { score, grade };
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export async function scanWebsite(url: string): Promise<ScanResult> {
  const parsed = normaliseUrl(url);
  const hostname = parsed.hostname;
  const httpsUrl = new URL(`https://${hostname}${parsed.pathname}`);
  await assertSiteReachable(httpsUrl.toString());

  // Run all checks in parallel
  const [sslResult, headerResult, httpsResult] = await Promise.all([
    withTimeout(checkSSL(hostname), TIMEOUT, "SSL check"),
    withTimeout(checkHeaders(httpsUrl), CHECK_TIMEOUT, "Headers check"),
    withTimeout(checkHTTPSRedirect(hostname), CHECK_TIMEOUT, "HTTPS redirect check"),
  ]);

  const serverExposed = !!(headerResult.serverSoftware || headerResult.poweredBy);

  const { score, grade } = calculateScore(
    sslResult,
    headerResult.headers,
    httpsResult,
    serverExposed,
  );

  return {
    ssl: sslResult,
    headers: headerResult.headers,
    https: httpsResult,
    server: {
      software: headerResult.serverSoftware,
      poweredBy: headerResult.poweredBy,
      exposed: serverExposed,
    },
    overallScore: score,
    overallGrade: grade,
  };
}

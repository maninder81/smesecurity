import https from "https";
import http from "http";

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
  return new Promise<SSLResult>((resolve) => {
    const req = https.request(
      {
        hostname,
        port: 443,
        method: "HEAD",
        path: "/",
        timeout: TIMEOUT,
        rejectUnauthorized: false, // We want to inspect even invalid certs
      },
      (res) => {
        const socket = res.socket as import("tls").TLSSocket;
        const cert = socket.getPeerCertificate();

        if (!cert || !cert.valid_to) {
          resolve({
            valid: false,
            issuer: "Unknown",
            expiryDate: "Unknown",
            daysUntilExpiry: 0,
            grade: "fail",
          });
          return;
        }

        const authorised = socket.authorized;
        const expiryDate = new Date(cert.valid_to);
        const now = new Date();
        const daysUntilExpiry = Math.floor(
          (expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
        );

        const rawIssuer = cert.issuer?.O || cert.issuer?.CN || "Unknown";
        const issuerOrg = Array.isArray(rawIssuer) ? rawIssuer[0] : rawIssuer;

        let grade: "pass" | "warn" | "fail" = "pass";
        if (!authorised || daysUntilExpiry <= 0) {
          grade = "fail";
        } else if (daysUntilExpiry <= 30) {
          grade = "warn";
        }

        resolve({
          valid: authorised && daysUntilExpiry > 0,
          issuer: issuerOrg,
          expiryDate: expiryDate.toISOString().split("T")[0],
          daysUntilExpiry: Math.max(daysUntilExpiry, 0),
          grade,
        });

        res.destroy();
      },
    );

    req.on("error", () => {
      resolve({
        valid: false,
        issuer: "Unknown",
        expiryDate: "Unknown",
        daysUntilExpiry: 0,
        grade: "fail",
      });
    });

    req.on("timeout", () => {
      req.destroy();
      resolve({
        valid: false,
        issuer: "Unknown",
        expiryDate: "Unknown",
        daysUntilExpiry: 0,
        grade: "fail",
      });
    });

    req.end();
  });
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
  const res = await fetch(url.toString(), {
    method: "GET",
    redirect: "follow",
    signal: AbortSignal.timeout(TIMEOUT),
  });

  const responseHeaders = res.headers;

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
  return new Promise<HTTPSResult>((resolve) => {
    const req = http.request(
      {
        hostname,
        port: 80,
        method: "HEAD",
        path: "/",
        timeout: TIMEOUT,
      },
      (res) => {
        const location = res.headers.location ?? "";
        const enforced = location.startsWith("https://");
        resolve({ enforced, grade: enforced ? "pass" : "fail" });
        res.destroy();
      },
    );

    req.on("error", () => {
      // If port 80 is unreachable that could mean HTTPS-only, treat as pass
      resolve({ enforced: true, grade: "pass" });
    });

    req.on("timeout", () => {
      req.destroy();
      // Timeout on port 80 likely means HTTPS-only
      resolve({ enforced: true, grade: "pass" });
    });

    req.end();
  });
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

  // Run all checks in parallel
  const [sslResult, headerResult, httpsResult] = await Promise.all([
    withTimeout(checkSSL(hostname), TIMEOUT, "SSL check"),
    withTimeout(checkHeaders(httpsUrl), TIMEOUT, "Headers check"),
    withTimeout(checkHTTPSRedirect(hostname), TIMEOUT, "HTTPS redirect check"),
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

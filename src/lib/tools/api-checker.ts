/**
 * API Security Checker — Tool 14.
 * Discovers and audits API endpoints for common security misconfigurations.
 */

import { SCANNER_USER_AGENT, makeFindingId, calculateGrade } from "./scan-utils";
import type { Finding, GradeResult } from "./scan-utils";
import { assertSiteReachable, getCatchAllBody, looksLikeHtml, readSnippet } from "./probe";

// ── Types ────────────────────────────────────────────────────────────────────

export interface ApiDiscovery {
  swagger: string | null;
  openapi: string | null;
  graphql: boolean;
  restBase: string | null;
}

export interface ApiCheckResult {
  url: string;
  grade: string;
  score: number;
  discovery: ApiDiscovery;
  findings: Finding[];
}

const CATEGORY = "API Security";

// ── Helpers ──────────────────────────────────────────────────────────────────

async function fetchJson(url: string, timeoutMs = 6_000): Promise<{ status: number; body: string; headers: Headers } | null> {
  try {
    const r = await fetch(url, {
      headers: {
        "User-Agent": SCANNER_USER_AGENT,
        "Accept": "application/json",
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    return { status: r.status, body: await r.text(), headers: r.headers };
  } catch {
    return null;
  }
}

function isJson(body: string): boolean {
  if (!/^\s*[[{]/.test(body)) return false;
  try {
    JSON.parse(body);
    return true;
  } catch {
    return false;
  }
}

/** True only when the server actually returned its schema, not an error mentioning it. */
function hasIntrospectionData(body: string): boolean {
  try {
    const json = JSON.parse(body) as { data?: { __schema?: { types?: unknown } } | null };
    return Array.isArray(json.data?.__schema?.types);
  } catch {
    return false;
  }
}

// ── Discovery ─────────────────────────────────────────────────────────────────

async function discoverApiEndpoints(url: string, findings: Finding[]): Promise<ApiDiscovery> {
  const discovery: ApiDiscovery = {
    swagger: null,
    openapi: null,
    graphql: false,
    restBase: null,
  };

  const candidates = [
    "/swagger.json", "/swagger.yaml", "/api-docs", "/api-docs.json",
    "/openapi.json", "/openapi.yaml", "/v1/swagger.json", "/api/swagger.json",
    "/api/openapi.json", "/docs/api.json",
  ];

  for (const path of candidates) {
    const r = await fetchJson(`${url}${path}`);
    if (!r || r.status !== 200) continue;

    // A spec declares its version as a top-level key; a page that mentions Swagger does not
    const specKey = looksLikeHtml(r.body, r.headers.get("content-type"))
      ? null
      : /^[\s{]*["']?(swagger|openapi)["']?\s*:/m.exec(r.body);
    if (specKey) {
      const isOpenApi = specKey[1] === "openapi";
      if (isOpenApi) {
        discovery.openapi = path;
      } else {
        discovery.swagger = path;
      }

      findings.push({
        id: makeFindingId("api"),
        title: `API specification exposed at ${path}`,
        severity: "medium",
        category: CATEGORY,
        description: `An API specification file (${isOpenApi ? "OpenAPI" : "Swagger"}) is publicly accessible at ${path}. This reveals all API endpoints, parameters, and potentially authentication mechanisms.`,
        technical_detail: `GET ${url}${path} → HTTP 200 with API spec`,
        remediation: "Restrict access to API documentation. Require authentication to access API specs, or move them to internal documentation only. Consider using a developer portal with authentication.",
        evidence: `GET ${path} → HTTP 200 (${r.body.length} bytes of API spec)`,
        grc_control_codes: ["CIS-03", "CI-17"],
      });
      break;
    }
  }

  // GraphQL introspection check
  const graphqlEndpoints = ["/graphql", "/api/graphql", "/gql", "/query"];
  for (const path of graphqlEndpoints) {
    const r = await fetchJson(`${url}${path}`, 5_000);
    if (!r || r.status === 404) continue;

    // Try introspection query
    try {
      const introspectResp = await fetch(`${url}${path}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": SCANNER_USER_AGENT,
        },
        body: JSON.stringify({ query: "{ __schema { types { name } } }" }),
        signal: AbortSignal.timeout(5_000),
      });
      const introspectBody = await introspectResp.text();
      if (hasIntrospectionData(introspectBody)) {
        discovery.graphql = true;
        findings.push({
          id: makeFindingId("api"),
          title: "GraphQL introspection is enabled",
          severity: "medium",
          category: CATEGORY,
          description: `GraphQL introspection is enabled at ${path}. This allows any user to query the complete GraphQL schema, exposing all types, fields, and queries including those not meant to be public.`,
          technical_detail: `POST ${url}${path} with introspection query → schema returned`,
          remediation: "Disable GraphQL introspection in production. Most GraphQL servers have a setting to disable it (e.g., in Apollo Server: introspection: false). Only enable it in development environments.",
          evidence: `POST ${path} with __schema query → schema data returned`,
          grc_control_codes: ["CIS-03", "CI-17"],
        });
        break;
      }
    } catch {
      continue;
    }
  }

  return discovery;
}

// ── Security checks ───────────────────────────────────────────────────────────

async function checkUnauthenticatedEndpoints(url: string, findings: Finding[]) {
  const catchAllBody = await getCatchAllBody(url);
  const sensitiveEndpoints = [
    { path: "/api/users", label: "User list" },
    { path: "/api/admin", label: "Admin API" },
    { path: "/api/v1/users", label: "User list (v1)" },
    { path: "/api/v2/users", label: "User list (v2)" },
    { path: "/api/config", label: "Configuration" },
    { path: "/api/settings", label: "Settings" },
    { path: "/api/health", label: "Health check" },
    { path: "/api/debug", label: "Debug endpoint" },
    { path: "/api/metrics", label: "Metrics" },
  ];

  for (const { path, label } of sensitiveEndpoints) {
    const r = await fetchJson(`${url}${path}`);
    if (!r || r.status !== 200) continue;

    // Check if it looks like sensitive JSON data
    if (isJson(r.body) && r.body !== catchAllBody) {
      // Health checks are normally public
      const severity = path === "/api/health" ? "info" : path.includes("admin") || path.includes("debug") ? "high" : "medium";
      findings.push({
        id: makeFindingId("api"),
        title: `Unauthenticated access to API endpoint: ${path}`,
        severity,
        category: CATEGORY,
        description: `${label} endpoint (${path}) is accessible without authentication and returns JSON data.`,
        technical_detail: `GET ${url}${path} → HTTP 200 with JSON response`,
        remediation: "Implement authentication for all API endpoints. Use JWT, API keys, or OAuth. Apply the principle of least privilege — only expose the minimum data required.",
        evidence: `GET ${path} → HTTP 200 (${r.body.length} bytes of JSON)`,
        grc_control_codes: ["CIS-05", "CE-IAM-01", "CI-01"],
      });
    }
  }
}

async function checkApiHeaders(url: string, findings: Finding[]) {
  const apiPaths = ["/api", "/api/v1", "/graphql"];

  for (const path of apiPaths) {
    try {
      const r = await fetch(`${url}${path}`, {
        headers: { "User-Agent": SCANNER_USER_AGENT },
        signal: AbortSignal.timeout(5_000),
      });

      // Only judge real API responses, not web pages or missing addresses
      const isApi = /json/i.test(r.headers.get("content-type") ?? "");
      await r.body?.cancel();
      if (r.status === 404 || r.status >= 500 || !isApi) continue;

      // Check CORS
      const acao = r.headers.get("access-control-allow-origin");
      if (acao === "*") {
        findings.push({
          id: makeFindingId("api"),
          title: `API endpoint ${path} has wildcard CORS (Access-Control-Allow-Origin: *)`,
          severity: "medium",
          category: CATEGORY,
          description: `The API endpoint ${path} allows requests from any origin. This is acceptable for truly public APIs but can be a risk if the API handles authenticated requests.`,
          technical_detail: `GET ${url}${path} → Access-Control-Allow-Origin: *`,
          remediation: "Restrict CORS to specific trusted origins. Only use wildcard CORS for fully public, read-only APIs.",
          evidence: `Access-Control-Allow-Origin: * on ${path}`,
          grc_control_codes: ["CIS-06"],
        });
        break;
      }

      // Check for security headers on API responses
      const hasSecurityHeaders =
        r.headers.has("x-content-type-options") &&
        r.headers.has("x-frame-options");

      if (!hasSecurityHeaders) {
        findings.push({
          id: makeFindingId("api"),
          title: `API endpoint ${path} missing security headers`,
          severity: "low",
          category: CATEGORY,
          description: `The API at ${path} does not set key security headers. While some headers are less critical for pure API responses, X-Content-Type-Options should always be set.`,
          technical_detail: `Response for ${path} missing X-Content-Type-Options`,
          remediation: "Add security headers to API responses: X-Content-Type-Options: nosniff, X-Frame-Options: DENY.",
          evidence: `${path}: missing X-Content-Type-Options, X-Frame-Options`,
          grc_control_codes: ["CI-14"],
        });
        break;
      }
    } catch {
      continue;
    }
  }
}

async function checkRateLimiting(url: string, findings: Finding[]) {
  // Send 5 rapid requests to check for rate limiting headers
  const apiPath = "/api";
  const responses: number[] = [];

  try {
    for (let i = 0; i < 5; i++) {
      const r = await fetch(`${url}${apiPath}`, {
        headers: { "User-Agent": SCANNER_USER_AGENT },
        signal: AbortSignal.timeout(3_000),
      });
      const body = await readSnippet(r);
      // No API here, so there is nothing to rate limit
      if (i === 0 && (r.status === 404 || r.status >= 500 || !isJson(body))) return;
      responses.push(r.status);

      // Check for rate limit headers on first response
      if (i === 0) {
        const hasRateLimitHeaders =
          r.headers.has("x-ratelimit-limit") ||
          r.headers.has("ratelimit-limit") ||
          r.headers.has("x-rate-limit-limit") ||
          r.headers.has("retry-after");

        if (hasRateLimitHeaders) {
          findings.push({
            id: makeFindingId("api"),
            title: "API rate limiting is configured",
            severity: "pass",
            category: CATEGORY,
            description: "Rate limiting headers detected on API responses, indicating protection against brute-force and abuse.",
            technical_detail: `Rate limit headers found on ${apiPath}`,
            remediation: "",
            evidence: `Rate limit headers detected on ${url}${apiPath}`,
            grc_control_codes: [],
          });
          return; // Rate limiting confirmed
        }
      }
    }

    // No rate limiting detected
    if (responses.every((s) => s < 429)) {
      findings.push({
        id: makeFindingId("api"),
        title: "No API rate limiting detected",
        severity: "low",
        category: CATEGORY,
        description: "No rate limiting headers were found in API responses. Without rate limiting, the API may be vulnerable to brute-force attacks, credential stuffing, and resource exhaustion.",
        technical_detail: `5 rapid requests to ${url}${apiPath}: no rate limit headers or 429 responses`,
        remediation: "Implement rate limiting for all API endpoints. Use middleware like express-rate-limit, nginx rate limiting, or API gateway rate limiting (AWS API Gateway, Kong, etc.).",
        evidence: `${5} requests to ${apiPath}: all returned HTTP ${responses[0]}, no rate limit headers`,
        grc_control_codes: ["CIS-06", "CE-FW-03"],
      });
    }
  } catch {
    // API path not available — skip
  }
}

// ── Main export ───────────────────────────────────────────────────────────────

export async function checkApiSecurity(url: string): Promise<ApiCheckResult> {
  const findings: Finding[] = [];
  await assertSiteReachable(url);

  const [discovery] = await Promise.all([
    discoverApiEndpoints(url, findings),
    checkApiHeaders(url, findings),
    checkRateLimiting(url, findings),
  ]);

  // Run after discovery (sequential)
  await checkUnauthenticatedEndpoints(url, findings);

  if (findings.length === 0 || findings.every((f) => f.severity === "pass" || f.severity === "info")) {
    findings.push({
      id: makeFindingId("api"),
      title: "No major API security issues detected",
      severity: "pass",
      category: CATEGORY,
      description: "We found no security issues at the API addresses we checked. APIs hosted at other addresses are not covered.",
      technical_detail: "API discovery and security checks completed with no critical findings.",
      remediation: "",
      evidence: "API security checks: no issues found",
      grc_control_codes: [],
    });
  }

  const { grade, score }: GradeResult = calculateGrade(findings);

  return {
    url,
    grade,
    score,
    discovery,
    findings,
  };
}

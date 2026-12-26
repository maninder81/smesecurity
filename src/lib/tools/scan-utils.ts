/**
 * Shared scan utilities for all security scanning tools.
 * Used by VA Scanner, DNS Health, SSL Monitor, WordPress Scanner, etc.
 */

// ── Types ──────────────────────────────────────────────────────────────────

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info' | 'pass';

export interface CVEReference {
  id: string;
  severity: string;
  cvss_score: number;
  summary: string;
  published_date: string;
  url: string;
}

export interface Finding {
  id: string;
  title: string;
  severity: Severity;
  category: string;
  description: string;
  technical_detail: string;
  remediation: string;
  cve_ids?: string[];
  cvss_score?: number;
  evidence: string;
  grc_control_codes?: string[];
}

export interface GradeResult {
  grade: string;
  score: number;
  colour: string;
}

// ── Constants ──────────────────────────────────────────────────────────────

export const SCANNER_USER_AGENT =
  'SMESecurity-Scanner/1.0 (+https://smesecurity.com/scanner-info)';

// ── Timeout wrapper ────────────────────────────────────────────────────────

/**
 * Wraps a promise with a timeout. If the promise does not resolve within
 * `timeoutMs` milliseconds, rejects with a TimeoutError (or returns `fallbackValue`).
 */
export async function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs = 10_000,
  fallbackValue?: T
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | null = null;

  const timeoutPromise = new Promise<T>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(`Operation timed out after ${timeoutMs}ms`));
    }, timeoutMs);
  });

  try {
    const result = await Promise.race([promise, timeoutPromise]);
    return result;
  } catch (err) {
    if (fallbackValue !== undefined) return fallbackValue;
    throw err;
  } finally {
    if (timer !== null) clearTimeout(timer);
  }
}

// ── Domain / URL normalisation ─────────────────────────────────────────────

const DOMAIN_REGEX =
  /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;

/**
 * Strips protocol, www prefix, trailing slashes and paths.
 * Returns a clean domain like "example.com".
 * Throws if the result is not a valid domain.
 */
export function normaliseDomain(input: string): string {
  let clean = input.trim().toLowerCase();

  // Strip protocol
  clean = clean.replace(/^https?:\/\//, '');
  // Strip www.
  clean = clean.replace(/^www\./, '');
  // Strip path, query, fragment
  clean = clean.split('/')[0].split('?')[0].split('#')[0];
  // Strip port
  clean = clean.split(':')[0];

  if (!DOMAIN_REGEX.test(clean)) {
    throw new Error(`Invalid domain: ${input}`);
  }
  return clean;
}

/**
 * Ensures the URL has https:// prefix, strips trailing slashes.
 * Returns a clean URL like "https://example.com".
 */
export function normaliseUrl(input: string): string {
  let clean = input.trim();

  if (!clean.startsWith('http://') && !clean.startsWith('https://')) {
    clean = `https://${clean}`;
  }
  // Upgrade to https
  clean = clean.replace(/^http:\/\//, 'https://');
  // Strip trailing slash
  clean = clean.replace(/\/+$/, '');

  try {
    const url = new URL(clean);
    return `${url.protocol}//${url.host}${url.pathname === '/' ? '' : url.pathname}`;
  } catch {
    throw new Error(`Invalid URL: ${input}`);
  }
}

// ── SSRF Protection ────────────────────────────────────────────────────────

/**
 * Returns true if the hostname resolves to a private / non-routable address.
 * Call this BEFORE making any outbound request to user-supplied targets.
 */
export function isPrivateHostname(hostname: string): boolean {
  // URL hostnames wrap IPv6 addresses in brackets
  const lower = hostname.toLowerCase().replace(/^\[|\]$/g, '');

  // Explicit localhost variants
  if (lower === 'localhost' || lower.endsWith('.localhost')) return true;

  // IPv4 private ranges
  const ipv4Match = hostname.match(
    /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/
  );
  if (ipv4Match) {
    const [, a, b, c] = ipv4Match.map(Number);
    if (
      a === 127 || // 127.0.0.0/8 loopback
      a === 10 || // 10.0.0.0/8 private
      (a === 172 && b >= 16 && b <= 31) || // 172.16.0.0/12 private
      (a === 192 && b === 168) || // 192.168.0.0/16 private
      (a === 169 && b === 254) || // 169.254.0.0/16 link-local
      a === 0 // 0.0.0.0/8
    ) {
      return true;
    }
    // Internal metadata services (AWS, GCP, Azure)
    if (a === 100 && b === 64) return true; // 100.64.0.0/10 CGN
  }

  // IPv6 loopback / link-local / ULA. The colon matters: without it, real
  // domains such as fcbarcelona.com and fdic.gov would be rejected.
  if (
    lower === '::1' ||
    lower.startsWith('fe80:') ||
    /^f[cd][0-9a-f]{0,2}:/.test(lower)
  ) {
    return true;
  }

  return false;
}

// ── Grade Calculator ───────────────────────────────────────────────────────

const SEVERITY_WEIGHTS: Record<Severity, number> = {
  critical: 25,
  high: 15,
  medium: 8,
  low: 3,
  info: 0,
  pass: 0,
};

const PASS_BONUS = 5;

/** Best score possible while a problem of this severity is open. */
const SEVERITY_CAPS: Partial<Record<Severity, number>> = {
  critical: 49, // F
  high: 79, // B
  medium: 89, // A
};

/**
 * Calculates an overall grade and score (0-100) from a list of findings.
 * Starts at 100, deducts points for each negative finding, adds for passes.
 * Passes can never hide a serious problem: see SEVERITY_CAPS.
 */
export function calculateGrade(findings: Finding[]): GradeResult {
  let score = 100;

  for (const f of findings) {
    if (f.severity === 'pass') {
      // No deduction for pass findings — they represent things that are correctly configured
      continue;
    }
    score -= SEVERITY_WEIGHTS[f.severity] ?? 0;
  }

  // Count passes and add a small bonus (capped)
  const passCount = findings.filter((f) => f.severity === 'pass').length;
  score += Math.min(passCount * PASS_BONUS, 15);

  for (const f of findings) {
    score = Math.min(score, SEVERITY_CAPS[f.severity] ?? 100);
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  let grade: string;
  let colour: string;

  if (score >= 90) { grade = 'A+'; colour = '#10B981'; }
  else if (score >= 80) { grade = 'A'; colour = '#10B981'; }
  else if (score >= 70) { grade = 'B'; colour = '#34D399'; }
  else if (score >= 60) { grade = 'C'; colour = '#F59E0B'; }
  else if (score >= 50) { grade = 'D'; colour = '#F97316'; }
  else { grade = 'F'; colour = '#EF4444'; }

  return { grade, score, colour };
}

// ── In-memory rate limiter ─────────────────────────────────────────────────

interface RateLimitEntry {
  count: number;
  windowStart: number;
}

const rateLimitMap = new Map<string, RateLimitEntry>();

// Clean up expired entries every 10 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitMap.entries()) {
    if (now - entry.windowStart > 3_600_000) {
      rateLimitMap.delete(key);
    }
  }
}, 600_000);

/**
 * Returns true if the request is allowed, false if rate-limited.
 * Uses a sliding-window count per `key` (typically IP address).
 *
 * @param key       Identifier (e.g. IP address)
 * @param maxReqs   Max requests allowed in the window
 * @param windowMs  Window duration in milliseconds (default: 1 hour)
 */
export function checkRateLimit(
  key: string,
  maxReqs: number,
  windowMs = 3_600_000
): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(key);

  if (!entry || now - entry.windowStart >= windowMs) {
    rateLimitMap.set(key, { count: 1, windowStart: now });
    return true;
  }

  if (entry.count >= maxReqs) return false;

  entry.count += 1;
  return true;
}

// ── IP extraction helper ───────────────────────────────────────────────────

export function getClientIp(request: Request): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    request.headers.get('x-real-ip') ??
    'unknown'
  );
}

// ── Finding ID generator ───────────────────────────────────────────────────

let _findingCounter = 0;

export function makeFindingId(prefix: string): string {
  return `${prefix}-${++_findingCounter}-${Date.now().toString(36)}`;
}

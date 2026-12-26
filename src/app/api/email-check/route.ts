import { NextRequest, NextResponse } from "next/server";
import { checkEmailSecurity } from "@/lib/tools/email-checker";

// ── Rate Limiting ────────────────────────────────────────────────────────────

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitMap = new Map<string, RateLimitEntry>();
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const REQUEST_TIMEOUT_MS = 15_000; // 15 seconds

/**
 * Clean up expired rate limit entries periodically to prevent memory leaks.
 */
function cleanupRateLimitMap() {
  const now = Date.now();
  for (const [key, entry] of rateLimitMap) {
    if (now > entry.resetAt) {
      rateLimitMap.delete(key);
    }
  }
}

// Run cleanup every 5 minutes
if (typeof setInterval !== "undefined") {
  setInterval(cleanupRateLimitMap, 5 * 60_000);
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }
  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    // First request or window expired — start a fresh window
    const resetAt = now + RATE_LIMIT_WINDOW_MS;
    rateLimitMap.set(ip, { count: 1, resetAt });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1, resetAt };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count += 1;
  return { allowed: true, remaining: RATE_LIMIT_MAX - entry.count, resetAt: entry.resetAt };
}

// ── Validation ───────────────────────────────────────────────────────────────

/**
 * Basic domain validation.
 * Allows standard domains (e.g. example.com, sub.example.co.uk).
 */
const DOMAIN_REGEX = /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;

function isValidDomain(domain: string): boolean {
  if (!domain || domain.length > 253) return false;
  return DOMAIN_REGEX.test(domain);
}

// ── Route Handler ────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  // Rate limiting
  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(clientIp);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "Too many requests. Please wait a moment before trying again.",
        retryAfter: Math.ceil((rateLimit.resetAt - Date.now()) / 1000),
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((rateLimit.resetAt - Date.now()) / 1000)),
          "X-RateLimit-Limit": String(RATE_LIMIT_MAX),
          "X-RateLimit-Remaining": String(rateLimit.remaining),
        },
      }
    );
  }

  // Parse body
  let body: { domain?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON in request body." },
      { status: 400 }
    );
  }

  // Email records live on the main domain, not its www address
  const domain = body.domain?.trim().toLowerCase().replace(/^www\./, "");

  if (!domain) {
    return NextResponse.json(
      { error: "Please provide a domain name (e.g. example.com)." },
      { status: 400 }
    );
  }

  if (!isValidDomain(domain)) {
    return NextResponse.json(
      { error: "Invalid domain format. Please enter a valid domain (e.g. example.com)." },
      { status: 400 }
    );
  }

  // Run check with timeout
  try {
    const results = await Promise.race([
      checkEmailSecurity(domain),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Request timed out")), REQUEST_TIMEOUT_MS)
      ),
    ]);

    return NextResponse.json(results, {
      headers: {
        "X-RateLimit-Limit": String(RATE_LIMIT_MAX),
        "X-RateLimit-Remaining": String(rateLimit.remaining),
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";

    if (message === "Request timed out") {
      return NextResponse.json(
        { error: "The check took too long. The domain's DNS servers may be slow or unreachable. Please try again." },
        { status: 504 }
      );
    }

    console.error(`[email-check] Error checking ${domain}:`, error);

    return NextResponse.json(
      { error: "An unexpected error occurred while checking the domain. Please try again later." },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { ScanTargetError } from "@/lib/tools/probe";
import { scanWebsite } from "@/lib/tools/website-scanner";

// ---------------------------------------------------------------------------
// In-memory rate limiting: 5 requests per IP per minute
// ---------------------------------------------------------------------------

const RATE_LIMIT_WINDOW = 60_000; // 1 minute in ms
const RATE_LIMIT_MAX = 5;

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

// Periodically clean up stale entries so the map doesn't grow unbounded
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimitMap) {
    if (now > entry.resetAt) {
      rateLimitMap.delete(ip);
    }
  }
}, RATE_LIMIT_WINDOW);

// ---------------------------------------------------------------------------
// URL validation
// ---------------------------------------------------------------------------

function normaliseAndValidateUrl(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.trim().length === 0) return null;

  let url = raw.trim();

  // Auto-prepend https:// if no protocol supplied
  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }

  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) return null;
    // Must have a valid hostname (at least one dot, or localhost)
    if (!parsed.hostname.includes(".") && parsed.hostname !== "localhost") return null;
    return url;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// POST handler
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  // Determine client IP for rate limiting
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() ?? request.headers.get("x-real-ip") ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  // Parse body
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const validatedUrl = normaliseAndValidateUrl(body.url);
  if (!validatedUrl) {
    return NextResponse.json(
      {
        error:
          "Invalid URL. Please provide a valid website address (e.g. example.com).",
      },
      { status: 400 },
    );
  }

  // 30-second overall timeout
  try {
    const result = await Promise.race([
      scanWebsite(validatedUrl),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Scan timed out")), 30_000),
      ),
    ]);

    return NextResponse.json({ result });
  } catch (error) {
    if (error instanceof ScanTargetError) {
      return NextResponse.json({ error: error.message }, { status: 422 });
    }
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred.";
    return NextResponse.json(
      { error: `Scan failed: ${message}` },
      { status: 500 },
    );
  }
}

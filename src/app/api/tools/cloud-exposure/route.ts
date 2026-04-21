import { NextRequest, NextResponse } from "next/server";
import { normaliseDomain, isPrivateHostname, checkRateLimit, getClientIp } from "@/lib/tools/scan-utils";
import { scanCloudExposure } from "@/lib/tools/cloud-exposure";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  // Stricter rate limit for cloud exposure (3/hour)
  if (!checkRateLimit(ip, 3, 3_600_000)) {
    return NextResponse.json({ error: "Rate limit exceeded. Cloud exposure scans are limited to 3 per hour." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { domain, company } = body as Record<string, unknown>;

  if (!domain || typeof domain !== "string") {
    return NextResponse.json({ error: "Missing required field: domain" }, { status: 400 });
  }
  if (!company || typeof company !== "string") {
    return NextResponse.json({ error: "Missing required field: company" }, { status: 400 });
  }

  let cleanDomain: string;
  try {
    cleanDomain = normaliseDomain(domain);
  } catch {
    return NextResponse.json({ error: "Invalid domain" }, { status: 400 });
  }

  if (isPrivateHostname(cleanDomain)) {
    return NextResponse.json({ error: "Private hostnames are not permitted" }, { status: 400 });
  }

  try {
    const result = await Promise.race([
      scanCloudExposure(cleanDomain, company.trim()),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("timeout")), 90_000)
      ),
    ]);
    return NextResponse.json(result);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "error";
    if (msg === "timeout") return NextResponse.json({ error: "Scan timed out" }, { status: 504 });
    return NextResponse.json({ error: "Cloud scan failed" }, { status: 500 });
  }
}

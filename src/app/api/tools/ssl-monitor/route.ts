import { NextRequest, NextResponse } from "next/server";
import { normaliseDomain, isPrivateHostname, checkRateLimit, getClientIp } from "@/lib/tools/scan-utils";
import { ScanTargetError } from "@/lib/tools/probe";
import { checkSslCertificate } from "@/lib/tools/ssl-monitor";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  if (!checkRateLimit(ip, 10, 3_600_000)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { domain } = body as Record<string, unknown>;
  if (!domain || typeof domain !== "string") {
    return NextResponse.json({ error: "Missing required field: domain" }, { status: 400 });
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
      checkSslCertificate(cleanDomain),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("timeout")), 30_000)
      ),
    ]);
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof ScanTargetError) {
      return NextResponse.json({ error: err.message }, { status: 422 });
    }
    const msg = err instanceof Error ? err.message : "error";
    if (msg === "timeout") return NextResponse.json({ error: "Timed out" }, { status: 504 });
    return NextResponse.json({ error: "SSL check failed" }, { status: 500 });
  }
}

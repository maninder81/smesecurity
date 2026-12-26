import { NextRequest, NextResponse } from "next/server";
import { normaliseUrl, isPrivateHostname, checkRateLimit, getClientIp } from "@/lib/tools/scan-utils";
import { ScanTargetError } from "@/lib/tools/probe";
import { scanWordPress } from "@/lib/tools/wordpress-scanner";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  if (!checkRateLimit(ip, 5, 3_600_000)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { target } = body as Record<string, unknown>;
  if (!target || typeof target !== "string") {
    return NextResponse.json({ error: "Missing required field: target" }, { status: 400 });
  }

  let url: string;
  try {
    url = normaliseUrl(target);
  } catch {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }

  const hostname = new URL(url).hostname;
  if (isPrivateHostname(hostname)) {
    return NextResponse.json({ error: "Private hostnames are not permitted" }, { status: 400 });
  }

  try {
    const result = await Promise.race([
      scanWordPress(url),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("timeout")), 60_000)
      ),
    ]);
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof ScanTargetError) {
      return NextResponse.json({ error: err.message }, { status: 422 });
    }
    const msg = err instanceof Error ? err.message : "error";
    if (msg === "timeout") return NextResponse.json({ error: "Scan timed out" }, { status: 504 });
    return NextResponse.json({ error: "Scan failed" }, { status: 500 });
  }
}

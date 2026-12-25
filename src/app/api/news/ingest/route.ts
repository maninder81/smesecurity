import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { runIngest } from "@/lib/news/ingest";
import { isAdminConfigured } from "@/lib/supabase/admin";

export const maxDuration = 300;
export const dynamic = "force-dynamic";

async function executeIngest(maxPerRun?: number) {
  const summary = await runIngest({ maxPerRun });
  if (summary.published > 0) {
    revalidatePath("/");
    revalidatePath("/news");
    revalidatePath("/topics/[topic]", "page");
  }
  return summary;
}

/** Manual trigger — guarded by admin key (same pattern as /api/newsletter/send). */
export async function POST(request: NextRequest) {
  const adminKey = process.env.NEWS_ADMIN_KEY;
  if (!adminKey || request.headers.get("x-admin-key") !== adminKey) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isAdminConfigured() || !process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "Ingestion not configured (Supabase service role / Anthropic key missing)" },
      { status: 503 }
    );
  }

  let maxPerRun: number | undefined;
  try {
    const body = await request.json();
    if (typeof body?.max === "number") maxPerRun = body.max;
  } catch {
    // no body — use defaults
  }

  try {
    const summary = await executeIngest(maxPerRun);
    return NextResponse.json({ ok: true, summary });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ingest failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** Cron trigger — Vercel cron sends Authorization: Bearer CRON_SECRET. */
export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret || request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isAdminConfigured() || !process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: "Ingestion not configured" }, { status: 503 });
  }

  try {
    const summary = await executeIngest();
    return NextResponse.json({ ok: true, summary });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ingest failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

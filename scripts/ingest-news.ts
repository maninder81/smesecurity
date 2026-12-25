/**
 * News Ingestion CLI
 *
 * Pulls cybersecurity news from RSS feeds, rewrites each story with an SME
 * angle via Claude, and publishes to the Supabase `articles` table.
 *
 * Prerequisites:
 *   1. Apply supabase/migrations/003_news_schema.sql
 *   2. Set in .env.local (auto-loaded): NEXT_PUBLIC_SUPABASE_URL,
 *      SUPABASE_SERVICE_ROLE_KEY, ANTHROPIC_API_KEY
 *
 * Usage:
 *   npx tsx scripts/ingest-news.ts               # fetch + rewrite up to 12
 *   npx tsx scripts/ingest-news.ts --max=3       # cap rewrites at 3
 *   npx tsx scripts/ingest-news.ts --dry-run     # fetch feeds only, no writes
 */

import fs from "fs";
import path from "path";

// Load .env.local before importing anything that reads process.env
function loadEnvLocal() {
  const envPath = path.join(__dirname, "..", ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (key && value && !process.env[key]) process.env[key] = value;
  }
}
loadEnvLocal();

const DRY_RUN = process.argv.includes("--dry-run");
const maxArg = process.argv.find((a) => a.startsWith("--max="));
const MAX = maxArg ? parseInt(maxArg.split("=")[1], 10) : undefined;

async function main() {
  const { runIngest } = await import("../src/lib/news/ingest");

  console.log(
    `Starting ingest${DRY_RUN ? " (dry run)" : ""}${MAX ? ` (max ${MAX})` : ""}...`
  );
  const summary = await runIngest({
    maxPerRun: MAX,
    dryRun: DRY_RUN,
    log: (m) => console.log(`  ${m}`),
  });

  console.log("\nSummary:");
  console.log(`  Feeds:     ${summary.feedsFetched} ok, ${summary.feedsFailed} failed`);
  console.log(`  Items:     ${summary.itemsSeen} seen, ${summary.itemsInserted} new`);
  console.log(
    `  Articles:  ${summary.published} published, ${summary.skipped} skipped, ${summary.failed} failed`
  );
  console.log(
    `  Tokens:    ${summary.inputTokens} in / ${summary.outputTokens} out` +
      ` (~$${((summary.inputTokens / 1e6) * 1 + (summary.outputTokens / 1e6) * 5).toFixed(4)})`
  );
}

main().catch((err) => {
  console.error("Ingest failed:", err);
  process.exit(1);
});

/**
 * Blog → Articles Import
 *
 * Imports the legacy MDX blog posts (src/content/blog) into the Supabase
 * `articles` table as article_type='analysis'. Idempotent: re-runs update
 * the same rows (guid_hash = sha256('blog:' + slug)).
 *
 * Usage:
 *   npx tsx scripts/import-blog.ts
 *   npx tsx scripts/import-blog.ts --dry-run
 */

import fs from "fs";
import path from "path";
import { createHash } from "crypto";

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

/** Map legacy category/tags onto news topic slugs. */
function mapTopics(category: string, tags: string[], title: string): string[] {
  const haystack = [category, ...tags, title].join(" ").toLowerCase();
  const topics = new Set<string>();
  if (/ransomware/.test(haystack)) topics.add("ransomware");
  if (/phishing|spoof|email|spf|dkim|dmarc|bec/.test(haystack)) topics.add("phishing-email");
  if (/breach/.test(haystack)) topics.add("data-breaches");
  if (/scam|fraud|invoice/.test(haystack)) topics.add("scams-fraud");
  if (/cloud|saas|microsoft 365|m365|google workspace/.test(haystack)) topics.add("cloud-saas");
  if (/vendor|supply.?chain|third.?party/.test(haystack)) topics.add("vendor-supply-chain");
  if (/compliance|essential.?eight|iso.?27001|privacy|gdpr|regulation/.test(haystack))
    topics.add("compliance-privacy");
  if (/\bai\b|artificial intelligence|deepfake/.test(haystack)) topics.add("ai-security");
  return [...topics].slice(0, 3);
}

async function main() {
  const { getAllPosts } = await import("../src/lib/blog");
  const { createAdminClient } = await import("../src/lib/supabase/admin");

  const posts = getAllPosts();
  console.log(`Found ${posts.length} blog posts`);
  if (DRY_RUN) {
    for (const post of posts) {
      console.log(
        `  ${post.slug} -> topics: [${mapTopics(post.category, post.tags, post.title).join(", ")}]`
      );
    }
    return;
  }

  const supabase = createAdminClient();
  const { data: topicRows, error: topicsError } = await supabase
    .from("topics")
    .select("id, slug");
  if (topicsError) throw new Error(topicsError.message);
  const topicIdBySlug = new Map((topicRows ?? []).map((t) => [t.slug, t.id]));

  for (const post of posts) {
    const guidHash = createHash("sha256").update(`blog:${post.slug}`).digest("hex");
    const row = {
      guid_hash: guidHash,
      slug: post.slug,
      status: "published",
      article_type: "analysis",
      title: post.title,
      dek: post.description,
      body_md: post.content,
      why_it_matters: [],
      severity: null,
      is_premium: false,
      source_name: null,
      source_url: null,
      source_title: post.title,
      published_at: new Date(post.date).toISOString(),
      author: post.author === "MP" ? "SME Security" : post.author,
      updated_at: new Date().toISOString(),
    };

    const { data: upserted, error } = await supabase
      .from("articles")
      .upsert(row, { onConflict: "guid_hash" })
      .select("id")
      .single();
    if (error || !upserted) {
      console.error(`  FAILED ${post.slug}: ${error?.message}`);
      continue;
    }

    const links = mapTopics(post.category, post.tags, post.title)
      .map((slug) => topicIdBySlug.get(slug))
      .filter(Boolean)
      .map((topicId) => ({ article_id: upserted.id, topic_id: topicId }));
    if (links.length > 0) {
      await supabase.from("article_topics").upsert(links, { ignoreDuplicates: true });
    }
    console.log(`  imported: ${post.slug} (${links.length} topics)`);
  }
  console.log("Done.");
}

main().catch((err) => {
  console.error("Import failed:", err);
  process.exit(1);
});

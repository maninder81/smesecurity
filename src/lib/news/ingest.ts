import { createHash } from "crypto";
import Parser from "rss-parser";
import { createAdminClient } from "@/lib/supabase/admin";
import { DEFAULT_FEEDS } from "./feeds";
import { rewriteArticle } from "./rewrite";

export interface IngestOptions {
  maxPerRun?: number;
  dryRun?: boolean;
  log?: (message: string) => void;
}

export interface IngestSummary {
  feedsFetched: number;
  feedsFailed: number;
  itemsSeen: number;
  itemsInserted: number;
  published: number;
  skipped: number;
  failed: number;
  inputTokens: number;
  outputTokens: number;
}

const RECENCY_DAYS = 3;
const MAX_ATTEMPTS = 3;
const DEFAULT_MAX_PER_RUN = 12;

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function slugify(title: string, hash: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 70)
    .replace(/-+$/, "");
  return `${base}-${hash.slice(0, 6)}`;
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#\d+;/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export async function runIngest(options: IngestOptions = {}): Promise<IngestSummary> {
  const { maxPerRun = DEFAULT_MAX_PER_RUN, dryRun = false, log = () => {} } = options;
  const supabase = createAdminClient();
  const parser = new Parser({ timeout: 20000 });

  const summary: IngestSummary = {
    feedsFetched: 0,
    feedsFailed: 0,
    itemsSeen: 0,
    itemsInserted: 0,
    published: 0,
    skipped: 0,
    failed: 0,
    inputTokens: 0,
    outputTokens: 0,
  };

  // ── 1. Load sources (DB first, fallback list) ─────────────
  const { data: dbSources } = await supabase
    .from("news_sources")
    .select("id, name, feed_url, homepage_url")
    .eq("active", true);

  const sources =
    dbSources && dbSources.length > 0
      ? dbSources
      : DEFAULT_FEEDS.map((f) => ({
          id: null as string | null,
          name: f.name,
          feed_url: f.feedUrl,
          homepage_url: f.homepageUrl,
        }));

  const cutoff = Date.now() - RECENCY_DAYS * 24 * 60 * 60 * 1000;

  // ── 2. Fetch feeds, insert pending rows (dedup on guid_hash) ──
  for (const source of sources) {
    try {
      const feed = await parser.parseURL(source.feed_url);
      summary.feedsFetched++;

      const rows = [];
      for (const item of feed.items ?? []) {
        const link = item.link ?? "";
        const guid = item.guid ?? link;
        if (!guid || !item.title) continue;

        const publishedAt = item.isoDate ? new Date(item.isoDate) : null;
        if (publishedAt && publishedAt.getTime() < cutoff) continue;

        summary.itemsSeen++;
        const snippet = stripHtml(
          item.contentSnippet ?? item.content ?? item.summary ?? ""
        );

        rows.push({
          guid_hash: sha256(guid),
          status: "pending",
          source_id: source.id,
          source_name: source.name,
          source_url: link,
          source_title: item.title,
          body_md: null,
          dek: snippet.slice(0, 2000) || null, // staging area for the snippet until rewrite
          source_published_at: publishedAt?.toISOString() ?? null,
        });
      }

      if (rows.length > 0 && !dryRun) {
        const { count, error } = await supabase
          .from("articles")
          .upsert(rows, {
            onConflict: "guid_hash",
            ignoreDuplicates: true,
            count: "exact",
          });
        if (error) throw new Error(error.message);
        summary.itemsInserted += count ?? 0;
      }

      if (source.id && !dryRun) {
        await supabase
          .from("news_sources")
          .update({ last_fetched_at: new Date().toISOString(), last_status: "ok" })
          .eq("id", source.id);
      }
      log(`feed ok: ${source.name} (${feed.items?.length ?? 0} items)`);
    } catch (err) {
      summary.feedsFailed++;
      const message = err instanceof Error ? err.message : String(err);
      log(`feed FAILED: ${source.name} — ${message}`);
      if (source.id && !dryRun) {
        await supabase
          .from("news_sources")
          .update({
            last_fetched_at: new Date().toISOString(),
            last_status: `error: ${message.slice(0, 200)}`,
          })
          .eq("id", source.id);
      }
    }
  }

  if (dryRun) {
    log("dry run — skipping rewrite stage");
    return summary;
  }

  // ── 3. Process pending rows, oldest first (resume point) ──
  const { data: pending, error: pendingError } = await supabase
    .from("articles")
    .select("id, guid_hash, source_name, source_title, source_url, dek")
    .eq("status", "pending")
    .lt("attempts", MAX_ATTEMPTS)
    .order("created_at", { ascending: true })
    .limit(maxPerRun);

  if (pendingError) throw new Error(pendingError.message);

  const { data: topicRows } = await supabase.from("topics").select("id, slug");
  const topicIdBySlug = new Map((topicRows ?? []).map((t) => [t.slug, t.id]));

  for (const row of pending ?? []) {
    // Increment attempts before the rewrite so a crash mid-call still counts
    const { data: current } = await supabase
      .from("articles")
      .select("attempts")
      .eq("id", row.id)
      .single();
    const attempts = (current?.attempts ?? 0) + 1;
    await supabase.from("articles").update({ attempts }).eq("id", row.id);

    try {
      const result = await rewriteArticle({
        sourceName: row.source_name ?? "Unknown",
        title: row.source_title ?? "",
        snippet: row.dek ?? "",
        link: row.source_url ?? "",
      });

      summary.inputTokens += result.inputTokens;
      summary.outputTokens += result.outputTokens;

      if (!result.smeRelevant) {
        await supabase
          .from("articles")
          .update({
            status: "skipped",
            model: result.model,
            input_tokens: result.inputTokens,
            output_tokens: result.outputTokens,
            updated_at: new Date().toISOString(),
          })
          .eq("id", row.id);
        summary.skipped++;
        log(`skipped (not SME relevant): ${row.source_title}`);
        continue;
      }

      const slug = slugify(result.title, row.guid_hash);
      const { error: publishError } = await supabase
        .from("articles")
        .update({
          status: "published",
          slug,
          title: result.title,
          dek: result.dek,
          body_md: result.bodyMd,
          why_it_matters: result.whyItMatters,
          severity: result.severity,
          published_at: new Date().toISOString(),
          model: result.model,
          input_tokens: result.inputTokens,
          output_tokens: result.outputTokens,
          updated_at: new Date().toISOString(),
        })
        .eq("id", row.id);
      if (publishError) throw new Error(publishError.message);

      const topicLinks = result.topics
        .map((slug) => topicIdBySlug.get(slug))
        .filter(Boolean)
        .map((topicId) => ({ article_id: row.id, topic_id: topicId }));
      if (topicLinks.length > 0) {
        await supabase
          .from("article_topics")
          .upsert(topicLinks, { ignoreDuplicates: true });
      }

      summary.published++;
      log(`published [${result.severity}]: ${result.title}`);
    } catch (err) {
      summary.failed++;
      const message = err instanceof Error ? err.message : String(err);
      log(`rewrite FAILED: ${row.source_title} — ${message}`);
      // Row stays pending (retried next run) until attempts hits the cap
      if (attempts >= MAX_ATTEMPTS) {
        await supabase
          .from("articles")
          .update({ status: "failed", updated_at: new Date().toISOString() })
          .eq("id", row.id);
      }
    }
  }

  return summary;
}

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_TOPICS, type Severity } from "./feeds";

/**
 * Public read-side data access for the news portal.
 *
 * Uses a cookie-less anon client (NOT src/lib/supabase/server.ts) so pages
 * stay static/ISR — the cookie-bound server client would force dynamic
 * rendering. RLS restricts reads to published articles.
 *
 * All functions degrade gracefully when Supabase env vars are unset (local
 * demo mode): they return empty results instead of throwing.
 */

export interface TopicRef {
  slug: string;
  name: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  dek: string | null;
  bodyMd: string | null;
  whyItMatters: string[];
  severity: Severity | null;
  isPremium: boolean;
  articleType: "news" | "analysis";
  sourceName: string | null;
  sourceUrl: string | null;
  publishedAt: string;
  author: string;
  topics: TopicRef[];
}

export interface Topic extends TopicRef {
  description: string | null;
  sortOrder: number;
}

export const PAGE_SIZE = 12;

let cached: SupabaseClient | null = null;

function getPublicClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  if (!cached) {
    cached = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return cached;
}

const ARTICLE_COLUMNS =
  "id, slug, title, dek, body_md, why_it_matters, severity, is_premium, article_type, source_name, source_url, published_at, author, article_topics(topics(slug, name))";

const LIST_COLUMNS =
  "id, slug, title, dek, severity, is_premium, article_type, source_name, published_at, author, article_topics(topics(slug, name))";

/* eslint-disable @typescript-eslint/no-explicit-any */
function mapArticle(row: any): Article {
  const topics: TopicRef[] = (row.article_topics ?? [])
    .map((at: any) => at.topics)
    .filter(Boolean)
    .map((t: any) => ({ slug: t.slug, name: t.name }));
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    dek: row.dek ?? null,
    bodyMd: row.body_md ?? null,
    whyItMatters: Array.isArray(row.why_it_matters) ? row.why_it_matters : [],
    severity: row.severity ?? null,
    isPremium: Boolean(row.is_premium),
    articleType: row.article_type === "analysis" ? "analysis" : "news",
    sourceName: row.source_name ?? null,
    sourceUrl: row.source_url ?? null,
    publishedAt: row.published_at,
    author: row.author ?? "SME Security News Desk",
    topics,
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

export interface ArticleListResult {
  articles: Article[];
  total: number;
  page: number;
  pageCount: number;
}

const EMPTY_LIST: ArticleListResult = { articles: [], total: 0, page: 1, pageCount: 0 };

export async function getLatestArticles(options: {
  page?: number;
  topic?: string;
  q?: string;
  type?: "news" | "analysis";
  limit?: number;
} = {}): Promise<ArticleListResult> {
  const supabase = getPublicClient();
  if (!supabase) return EMPTY_LIST;

  const page = Math.max(1, options.page ?? 1);
  const limit = options.limit ?? PAGE_SIZE;
  const from = (page - 1) * limit;

  let query = supabase
    .from("articles")
    .select(LIST_COLUMNS, { count: "exact" })
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .range(from, from + limit - 1);

  if (options.type) query = query.eq("article_type", options.type);
  if (options.q) query = query.textSearch("search", options.q, { type: "websearch" });
  if (options.topic) {
    // Filter via inner join on the topic slug
    query = supabase
      .from("articles")
      .select(
        "id, slug, title, dek, severity, is_premium, article_type, source_name, published_at, author, article_topics!inner(topics!inner(slug, name))",
        { count: "exact" }
      )
      .eq("status", "published")
      .eq("article_topics.topics.slug", options.topic)
      .order("published_at", { ascending: false })
      .range(from, from + limit - 1);
    if (options.q) query = query.textSearch("search", options.q, { type: "websearch" });
  }

  const { data, count, error } = await query;
  if (error || !data) return { ...EMPTY_LIST, page };

  const total = count ?? data.length;
  return {
    articles: data.map(mapArticle),
    total,
    page,
    pageCount: Math.ceil(total / limit),
  };
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const supabase = getPublicClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("articles")
    .select(ARTICLE_COLUMNS)
    .eq("status", "published")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return null;
  return mapArticle(data);
}

export async function getRecentSlugs(limit = 50): Promise<string[]> {
  const supabase = getPublicClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from("articles")
    .select("slug")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);
  return (data ?? []).map((r) => r.slug).filter(Boolean);
}

export async function getTopics(): Promise<Topic[]> {
  const supabase = getPublicClient();
  if (!supabase) return DEFAULT_TOPICS;
  const { data } = await supabase
    .from("topics")
    .select("slug, name, description, sort_order")
    .order("sort_order");
  if (!data || data.length === 0) return DEFAULT_TOPICS;
  return data.map((t) => ({
    slug: t.slug,
    name: t.name,
    description: t.description ?? null,
    sortOrder: t.sort_order,
  }));
}

export async function getTopicBySlug(slug: string): Promise<Topic | null> {
  const topics = await getTopics();
  return topics.find((t) => t.slug === slug) ?? null;
}

export async function getRelated(article: Article, limit = 4): Promise<Article[]> {
  const primaryTopic = article.topics[0]?.slug;
  if (!primaryTopic) {
    const { articles } = await getLatestArticles({ limit: limit + 1 });
    return articles.filter((a) => a.id !== article.id).slice(0, limit);
  }
  const { articles } = await getLatestArticles({ topic: primaryTopic, limit: limit + 1 });
  return articles.filter((a) => a.id !== article.id).slice(0, limit);
}

/** Latest high/critical story within 48h, else the newest story. */
export async function getTopStory(): Promise<Article | null> {
  const supabase = getPublicClient();
  if (!supabase) return null;

  const cutoff = new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString();
  const { data: urgent } = await supabase
    .from("articles")
    .select(LIST_COLUMNS)
    .eq("status", "published")
    .in("severity", ["high", "critical"])
    .gte("published_at", cutoff)
    .order("published_at", { ascending: false })
    .limit(1);

  if (urgent && urgent.length > 0) return mapArticle(urgent[0]);

  const { articles } = await getLatestArticles({ limit: 1 });
  return articles[0] ?? null;
}

export async function getAnalysisPicks(limit = 3): Promise<Article[]> {
  const { articles } = await getLatestArticles({ type: "analysis", limit });
  return articles;
}

export function timeAgo(iso: string): string {
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function readingTime(bodyMd: string | null): string {
  if (!bodyMd) return "1 min read";
  const words = bodyMd.split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

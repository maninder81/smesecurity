import { unstable_cache } from "next/cache";
import Parser from "rss-parser";
import { DEFAULT_FEEDS, type TopicSlug } from "./feeds";

export interface Headline {
  title: string;
  url: string;
  source: string;
  publishedAt: string;
  isAi: boolean;
}

const REVALIDATE_SECONDS = 1800;
const MAX_AGE_DAYS = 21;
const MAX_PER_SOURCE = 3;

const AI_PATTERN =
  /\b(AI|A\.I\.|artificial intelligence|super intelligence|LLMs?|gen(erative)? ?AI|agentic|deep ?fakes?|voice clon\w*|chatbots?|ChatGPT|Copilot|Claude|Gemini|prompt injection)\b/;

const NOT_NEWS = /\b(webinar|sponsored|week in review|product showcase|new infosec products|cybersecurity jobs|more stories)\b/i;

const TOPIC_PATTERNS: Record<Exclude<TopicSlug, "ai-security">, RegExp> = {
  ransomware: /ransom|extort|encryptor/i,
  "phishing-email": /phish|\bemails?\b|\bBEC\b|outlook|exchange server|spoof/i,
  "data-breaches": /breach|leak|stolen data|data theft|exposed|steals?\b/i,
  "scams-fraud": /scam|fraud|deep ?fake|impersonat|fake|crypto(currency)? theft/i,
  "cloud-saas": /cloud|microsoft 365|\bM365\b|google workspace|\bAWS\b|azure|entra|saas|salesforce/i,
  "vendor-supply-chain": /supply.chain|third.party|vendor|supplier|\bnpm\b|pypi|plugin|package/i,
  "compliance-privacy": /privacy|regulat|\blaw\b|fined?\b|gdpr|complian|\bbill\b|court/i,
};

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&#0?39;|&#8217;|&#8216;/g, "’")
    .replace(/&quot;/g, '"')
    .replace(/&#\d+;/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isWebUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === "https:" || protocol === "http:";
  } catch {
    return false;
  }
}

async function fetchFeed(name: string, feedUrl: string): Promise<Headline[]> {
  try {
    const res = await fetch(feedUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
      headers: { "User-Agent": "SMESecurityNews/1.0", Accept: "application/rss+xml, application/xml, text/xml, */*" },
    });
    if (!res.ok) return [];
    const feed = await new Parser().parseString(await res.text());
    const now = Date.now();
    return (feed.items ?? []).flatMap((item) => {
      const url = item.link?.trim() ?? "";
      const time = item.isoDate ? new Date(item.isoDate).getTime() : NaN;
      if (!item.title || !isWebUrl(url) || Number.isNaN(time)) return [];
      if (time > now + 3600_000 || now - time > MAX_AGE_DAYS * 86400_000) return [];
      const title = decodeEntities(item.title);
      // CISA's industrial-control advisories are not small-business news.
      if (NOT_NEWS.test(title) || url.includes("/ics-")) return [];
      return [
        {
          title,
          url,
          source: name,
          publishedAt: new Date(time).toISOString(),
          isAi: AI_PATTERN.test(title),
        },
      ];
    });
  } catch {
    // One feed being down must never take the page with it.
    return [];
  }
}

/**
 * Cache the short parsed list, not the raw feed: some feeds are several
 * megabytes, which is over the limit for cached responses.
 */
const readFeed = unstable_cache(fetchFeed, ["live-headlines-v1"], {
  revalidate: REVALIDATE_SECONDS,
});

/**
 * Current headlines straight from the public feeds: title, source, date and a
 * link to the original, nothing more. Needs no database or API key.
 */
export async function getLiveHeadlines(
  options: { topic?: string; q?: string; limit?: number; aiFirst?: boolean } = {}
): Promise<Headline[]> {
  const { topic, q, limit = 12, aiFirst = true } = options;
  const lists = await Promise.all(
    DEFAULT_FEEDS.map((f) => readFeed(f.name, f.feedUrl))
  );
  let items: Headline[] = lists
    .flat()
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  const seen = new Set<string>();
  items = items.filter((h) => {
    const key = h.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  if (topic === "ai-security") {
    items = items.filter((h) => h.isAi);
  } else if (topic && topic in TOPIC_PATTERNS) {
    const pattern = TOPIC_PATTERNS[topic as keyof typeof TOPIC_PATTERNS];
    items = items.filter((h) => pattern.test(h.title));
  }
  if (q) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    items = items.filter((h) => words.every((w) => h.title.toLowerCase().includes(w)));
  }

  if (!topic && !q) {
    // Keep one busy feed from filling the page.
    const perSource = new Map<string, number>();
    items = items.filter((h) => {
      const key = `${h.source}:${h.isAi}`;
      const n = (perSource.get(key) ?? 0) + 1;
      perSource.set(key, n);
      return n <= MAX_PER_SOURCE;
    });
    if (aiFirst) items = [...items.filter((h) => h.isAi), ...items.filter((h) => !h.isAi)];
  }
  return items.slice(0, limit);
}

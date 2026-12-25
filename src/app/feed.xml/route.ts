import { getLatestArticles } from "@/lib/news/queries";

export const revalidate = 900;

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://smesecurity.com";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const { articles } = await getLatestArticles({ limit: 30 });

  const items = articles
    .map((article) => {
      const attribution = article.sourceName
        ? ` Based on original reporting by ${article.sourceName}.`
        : "";
      return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${BASE_URL}/news/${article.slug}</link>
      <guid isPermaLink="true">${BASE_URL}/news/${article.slug}</guid>
      <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>
      <description>${escapeXml((article.dek ?? "") + attribution)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>SME Security News</title>
    <link>${BASE_URL}</link>
    <description>Cybersecurity news for small and medium businesses — what happened, who is affected, and what to do about it.</description>
    <language>en</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}

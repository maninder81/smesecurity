import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArticleCard } from "@/components/news/ArticleCard";
import { NewsSearchBar } from "@/components/news/NewsSearchBar";
import { Pagination } from "@/components/news/Pagination";
import { getLatestArticles, getTopics } from "@/lib/news/queries";

export const metadata: Metadata = {
  title: "News — Cybersecurity News for SMEs",
  description:
    "Daily cybersecurity news rewritten for small and medium businesses: what happened, who is affected, and what you should do about it.",
};

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string; topic?: string; type?: string }>;
}) {
  const params = await searchParams;
  const page = parseInt(params.page ?? "1", 10) || 1;
  const q = params.q?.trim() || undefined;
  const topic = params.topic?.trim() || undefined;
  const type =
    params.type === "analysis" || params.type === "news" ? params.type : undefined;

  const [result, topics] = await Promise.all([
    getLatestArticles({ page, q, topic, type }),
    getTopics(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            {type === "analysis" ? "Analysis & Guides" : "Security News"}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Cybersecurity news with a plain-English SME angle — updated
            throughout the day.
          </p>
        </div>
        <Suspense>
          <NewsSearchBar />
        </Suspense>
      </div>

      {/* Topic filter chips */}
      {topics.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2">
          <Link
            href="/news"
            className={`rounded-full border px-3 py-1 text-sm font-medium transition-colors ${
              !topic
                ? "border-blue bg-blue text-white"
                : "border-border text-foreground hover:bg-muted"
            }`}
          >
            All
          </Link>
          {topics.map((t) => (
            <Link
              key={t.slug}
              href={`/topics/${t.slug}`}
              className={`rounded-full border px-3 py-1 text-sm font-medium transition-colors ${
                topic === t.slug
                  ? "border-blue bg-blue text-white"
                  : "border-border text-foreground hover:bg-muted"
              }`}
            >
              {t.name}
            </Link>
          ))}
        </div>
      )}

      {q && (
        <p className="mb-6 text-sm text-muted-foreground">
          {result.total} result{result.total === 1 ? "" : "s"} for{" "}
          <span className="font-semibold text-foreground">&ldquo;{q}&rdquo;</span>
        </p>
      )}

      {result.articles.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <h2 className="text-xl font-semibold text-foreground">
            {q ? "No articles match your search" : "News feed warming up"}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {q
              ? "Try a different search term or browse by topic."
              : "Our automated news desk publishes throughout the day — check back shortly."}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {result.articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      <Pagination
        page={result.page}
        pageCount={result.pageCount}
        basePath="/news"
        searchParams={{ q, topic, type }}
      />
    </div>
  );
}

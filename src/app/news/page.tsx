import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArticleCard } from "@/components/news/ArticleCard";
import { HeadlineList, NoHeadlines } from "@/components/news/HeadlineList";
import { NewsSearchBar } from "@/components/news/NewsSearchBar";
import { Pagination } from "@/components/news/Pagination";
import { getLiveHeadlines } from "@/lib/news/headlines";
import { getLatestArticles, getTopics } from "@/lib/news/queries";

export const metadata: Metadata = {
  title: "AI-assisted attacks and security news for small business",
  description:
    "Security headlines that matter to small and medium businesses, with AI-assisted attacks first and links to the original reports.",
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

  // Until the news desk has stories of its own, show live headlines instead.
  const live = result.articles.length === 0 && type !== "analysis";
  const headlines = live ? await getLiveHeadlines({ topic, q, limit: 24 }) : [];
  const aiHeadlines = headlines.filter((h) => h.isAi);
  const otherHeadlines = headlines.filter((h) => !h.isAi);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl">
            {type === "analysis" ? "Analysis and guides" : "Security news"}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {live
              ? "Live headlines from sources we trust. Links open the original report."
              : "What happened, who is affected, and what your business should do."}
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
            className={`rounded-md border px-3.5 py-2 font-medium transition-colors ${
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
              className={`rounded-md border px-3.5 py-2 font-medium transition-colors ${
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

      {q && !live && (
        <p className="mb-6 text-sm text-muted-foreground">
          {result.total} result{result.total === 1 ? "" : "s"} for{" "}
          <span className="font-semibold text-foreground">&ldquo;{q}&rdquo;</span>
        </p>
      )}

      {live ? (
        headlines.length === 0 ? (
          <NoHeadlines />
        ) : (
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {[
              { title: "AI and security", items: aiHeadlines },
              { title: "Everything else", items: otherHeadlines },
            ]
              .filter((group) => group.items.length > 0)
              .map((group) => (
                <section key={group.title}>
                  <h2 className="border-b-2 border-foreground pb-3 text-2xl font-extrabold">
                    {group.title}
                  </h2>
                  <HeadlineList headlines={group.items} />
                </section>
              ))}
          </div>
        )
      ) : result.articles.length === 0 ? (
        <p className="py-6 text-lg text-muted-foreground">
          We haven&apos;t published any guides here yet. For step-by-step help
          now, see the{" "}
          <Link href="/threats" className="font-semibold text-blue underline underline-offset-4">
            top threats
          </Link>
          .
        </p>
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

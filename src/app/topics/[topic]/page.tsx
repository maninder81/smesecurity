import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticleCard } from "@/components/news/ArticleCard";
import { Pagination } from "@/components/news/Pagination";
import { TOPIC_SLUGS } from "@/lib/news/feeds";
import { getLatestArticles, getTopicBySlug } from "@/lib/news/queries";

export function generateStaticParams() {
  return TOPIC_SLUGS.map((topic) => ({ topic }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string }>;
}): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = await getTopicBySlug(slug);
  if (!topic) return { title: "Topic not found" };
  return {
    title: `${topic.name} — SME Security News`,
    description: topic.description ?? undefined,
  };
}

export default async function TopicPage({
  params,
  searchParams,
}: {
  params: Promise<{ topic: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { topic: slug } = await params;
  const { page: pageParam } = await searchParams;
  const page = parseInt(pageParam ?? "1", 10) || 1;

  const topic = await getTopicBySlug(slug);
  if (!topic) notFound();

  const result = await getLatestArticles({ topic: slug, page });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-blue">Topic</p>
      <h1 className="mt-1 text-3xl font-bold text-foreground sm:text-4xl">
        {topic.name}
      </h1>
      {topic.description && (
        <p className="mt-2 max-w-3xl text-lg text-muted-foreground">
          {topic.description}
        </p>
      )}

      {result.articles.length === 0 ? (
        <div className="mt-10 rounded-xl border border-border bg-card p-12 text-center">
          <h2 className="text-xl font-semibold text-foreground">
            No coverage yet
          </h2>
          <p className="mt-2 text-muted-foreground">
            Our news desk hasn&apos;t published any {topic.name.toLowerCase()} stories
            yet — check back soon.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {result.articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      <Pagination
        page={result.page}
        pageCount={result.pageCount}
        basePath={`/topics/${slug}`}
      />
    </div>
  );
}

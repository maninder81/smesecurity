import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticleCard } from "@/components/news/ArticleCard";
import { HeadlineList, NoHeadlines } from "@/components/news/HeadlineList";
import { Pagination } from "@/components/news/Pagination";
import { TOPIC_SLUGS } from "@/lib/news/feeds";
import { getLiveHeadlines } from "@/lib/news/headlines";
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
    title: `${topic.name} news for small business`,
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
  const headlines =
    result.articles.length === 0
      ? await getLiveHeadlines({ topic: slug, limit: 20 })
      : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl">
        {topic.name}
      </h1>
      {topic.description && (
        <p className="mt-2 max-w-3xl text-lg text-muted-foreground">
          {topic.description}
        </p>
      )}

      {result.articles.length === 0 ? (
        <section className="mt-10 max-w-3xl">
          <h2 className="border-b-2 border-foreground pb-3 text-2xl font-extrabold">
            Live headlines
          </h2>
          {headlines.length > 0 ? (
            <HeadlineList headlines={headlines} />
          ) : (
            <NoHeadlines />
          )}
        </section>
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

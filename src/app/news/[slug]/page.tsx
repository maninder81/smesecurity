import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { ArticleBody } from "@/components/news/ArticleBody";
import { ArticleCard } from "@/components/news/ArticleCard";
import { PremiumArticleView } from "@/components/news/PremiumArticleView";
import { SeverityBadge } from "@/components/news/SeverityBadge";
import { ShareButtons } from "@/components/news/ShareButtons";
import { TopicChip } from "@/components/news/TopicChip";
import { WhyItMatters } from "@/components/news/WhyItMatters";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";
import {
  getArticleBySlug,
  getRecentSlugs,
  getRelated,
  readingTime,
  timeAgo,
} from "@/lib/news/queries";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getRecentSlugs(50);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.dek ?? undefined,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.dek ?? undefined,
      publishedTime: article.publishedAt,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const related = await getRelated(article);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.dek ?? undefined,
    datePublished: article.publishedAt,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: "SME Security" },
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex flex-wrap items-center gap-2">
        <SeverityBadge severity={article.severity} />
        {article.topics.map((t) => (
          <TopicChip key={t.slug} topic={t} />
        ))}
      </div>

      <h1 className="mt-4 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
        {article.title}
      </h1>
      {article.dek && (
        <p className="mt-3 text-lg text-muted-foreground">{article.dek}</p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border pb-6 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{article.author}</span>
        <span>{timeAgo(article.publishedAt)}</span>
        <span>{readingTime(article.bodyMd)}</span>
        <div className="ml-auto">
          <ShareButtons title={article.title} path={`/news/${article.slug}`} />
        </div>
      </div>

      <WhyItMatters bullets={article.whyItMatters} />

      {article.bodyMd &&
        (article.isPremium ? (
          <PremiumArticleView
            slug={article.slug}
            previewMd={article.bodyMd.split(/\n\n+/).slice(0, 2).join("\n\n")}
          />
        ) : (
          <ArticleBody markdown={article.bodyMd} />
        ))}

      {article.sourceUrl && article.sourceName && (
        <div className="mt-8 rounded-lg border border-border bg-muted/50 p-4 text-sm">
          <span className="text-muted-foreground">
            This brief is based on original reporting by{" "}
          </span>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener nofollow"
            className="inline-flex items-center gap-1 font-medium text-blue hover:underline"
          >
            {article.sourceName} <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      )}

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-foreground">Related coverage</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {related.map((r) => (
              <ArticleCard key={r.id} article={r} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-12">
        <div className="rounded-lg bg-navy p-6 sm:p-10">
          <NewsletterSignup />
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link href="/news" className="text-sm font-medium text-blue hover:underline">
          ← All news
        </Link>
      </div>
    </div>
  );
}

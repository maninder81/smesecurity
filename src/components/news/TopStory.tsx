import Link from "next/link";
import { SeverityBadge } from "./SeverityBadge";
import { TopicChip } from "./TopicChip";
import { timeAgo, type Article } from "@/lib/news/queries";

export function TopStory({ article }: { article: Article }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-red">
          Top story
        </span>
        <SeverityBadge severity={article.severity} />
        {article.topics.map((t) => (
          <TopicChip key={t.slug} topic={t} />
        ))}
      </div>
      <Link href={`/news/${article.slug}`}>
        <h2 className="mt-3 text-2xl font-bold leading-tight text-foreground hover:text-blue sm:text-3xl">
          {article.title}
        </h2>
      </Link>
      {article.dek && (
        <p className="mt-3 text-base text-muted-foreground sm:text-lg">{article.dek}</p>
      )}
      <div className="mt-4 text-sm text-muted-foreground">
        {timeAgo(article.publishedAt)}
        {article.sourceName && <> · via {article.sourceName}</>}
      </div>
    </div>
  );
}

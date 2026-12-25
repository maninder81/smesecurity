import Link from "next/link";
import { SeverityBadge } from "./SeverityBadge";
import { timeAgo, type Article } from "@/lib/news/queries";

/** Compact row for rails and dense lists. */
export function ArticleListItem({ article }: { article: Article }) {
  return (
    <div className="border-b border-border py-3 last:border-b-0">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>{timeAgo(article.publishedAt)}</span>
        {article.topics[0] && (
          <>
            <span aria-hidden>·</span>
            <span>{article.topics[0].name}</span>
          </>
        )}
        <SeverityBadge severity={article.severity} className="ml-auto" />
      </div>
      <Link href={`/news/${article.slug}`}>
        <h4 className="mt-1 text-sm font-semibold leading-snug text-foreground hover:text-blue">
          {article.title}
        </h4>
      </Link>
    </div>
  );
}

import Link from "next/link";
import { Lock } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SeverityBadge } from "./SeverityBadge";
import { timeAgo, type Article } from "@/lib/news/queries";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Card className="h-full transition-shadow hover:shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <SeverityBadge severity={article.severity} />
          {article.articleType === "analysis" && (
            <span className="inline-flex items-center rounded-full border border-border px-2 py-0.5 text-xs font-medium text-muted-foreground">
              Analysis
            </span>
          )}
          {article.isPremium && (
            <Lock className="h-3 w-3 text-muted-foreground" aria-label="Members only" />
          )}
        </div>
        <Link href={`/news/${article.slug}`}>
          <h3 className="mt-2 text-lg font-semibold leading-tight text-foreground hover:text-blue">
            {article.title}
          </h3>
        </Link>
      </CardHeader>
      <CardContent>
        {article.dek && (
          <p className="text-sm text-muted-foreground line-clamp-3">{article.dek}</p>
        )}
        <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
          <span>{timeAgo(article.publishedAt)}</span>
          {article.topics[0] && (
            <>
              <span aria-hidden>·</span>
              <span>{article.topics[0].name}</span>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

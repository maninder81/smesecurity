import Link from "next/link";
import { cn } from "@/lib/utils";
import type { TopicRef } from "@/lib/news/queries";

export function TopicChip({
  topic,
  className,
}: {
  topic: TopicRef;
  className?: string;
}) {
  return (
    <Link
      href={`/topics/${topic.slug}`}
      className={cn(
        "inline-flex items-center rounded-full border border-blue/20 px-2 py-0.5 text-xs font-medium text-blue transition-colors hover:bg-blue/10",
        className
      )}
    >
      {topic.name}
    </Link>
  );
}

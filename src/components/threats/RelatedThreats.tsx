"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getThreatsForTool } from "@/lib/threats";

/** On a tool page, links to the threats that the tool helps with. */
export function RelatedThreats() {
  const slug = usePathname().split("/")[2] ?? "";
  const threats = getThreatsForTool(slug);
  if (threats.length === 0) return null;
  return (
    <div className="mt-8 rounded-xl border bg-card p-6">
      <h2 className="text-lg font-semibold">Threats this helps with</h2>
      <ul className="mt-2 space-y-2">
        {threats.map((t) => (
          <li key={t.slug}>
            <Link
              href={`/threats/${t.slug}`}
              className="font-semibold text-blue underline-offset-4 hover:underline"
            >
              {t.name}
            </Link>
            <span className="text-muted-foreground"> {t.change}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

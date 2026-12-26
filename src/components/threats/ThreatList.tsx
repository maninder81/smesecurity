import Link from "next/link";
import { THREATS } from "@/lib/threats";
import { getTool } from "@/lib/tools-catalog";

/** Rows on a wide screen, stacked on a phone. */
export function ThreatList({ showTools = false }: { showTools?: boolean }) {
  return (
    <ol className="border-t-2 border-foreground">
      {THREATS.map((t) => {
        const tool = showTools ? getTool(t.tools[0]) : undefined;
        return (
          <li
            key={t.slug}
            className={`grid gap-x-8 gap-y-2 border-b border-border py-5 lg:items-baseline ${
              showTools ? "lg:grid-cols-[1.2fr_1.5fr_1.2fr_1fr]" : "lg:grid-cols-[1.1fr_1.4fr_1.2fr]"
            }`}
          >
            <Link
              href={`/threats/${t.slug}`}
              className="text-xl font-bold leading-tight text-foreground underline decoration-border decoration-2 underline-offset-4 hover:decoration-signal"
            >
              {t.name}
            </Link>
            <span className="text-muted-foreground">{t.change}</span>
            <span>
              <strong>Do first:</strong> {t.first}
            </span>
            {tool && (
              <span>
                <span className="lg:sr-only">Free check: </span>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="font-semibold text-blue underline-offset-4 hover:underline"
                >
                  {tool.name}
                </Link>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

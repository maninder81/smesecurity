import type { Headline } from "@/lib/news/headlines";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Australia/Sydney",
  });
}

export function HeadlineList({ headlines }: { headlines: Headline[] }) {
  return (
    <ul className="divide-y divide-border">
      {headlines.map((h) => (
        <li key={h.url} className="py-4">
          <a
            href={h.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-semibold leading-snug text-foreground decoration-signal decoration-2 underline-offset-4 hover:underline"
          >
            {h.title}
          </a>
          <p className="mt-1 text-sm text-muted-foreground">
            {h.source}, <time dateTime={h.publishedAt}>{formatDate(h.publishedAt)}</time>
          </p>
        </li>
      ))}
    </ul>
  );
}

export function NoHeadlines() {
  return (
    <p className="py-6 text-muted-foreground">
      We can&apos;t load any matching headlines at the moment. For official
      warnings, see{" "}
      <a
        href="https://www.cyber.gov.au/alerts-and-advisories"
        className="font-medium text-blue underline underline-offset-4"
        target="_blank"
        rel="noopener noreferrer"
      >
        alerts from the Australian Cyber Security Centre
      </a>
      .
    </p>
  );
}

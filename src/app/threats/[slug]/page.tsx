import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/shared/PageHero";
import { HeadlineList } from "@/components/news/HeadlineList";
import { getLiveHeadlines } from "@/lib/news/headlines";
import { getThreat, THREATS, THREATS_REVIEWED } from "@/lib/threats";
import { getTool } from "@/lib/tools-catalog";

export const revalidate = 1800;
export const dynamicParams = false;

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return THREATS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const threat = getThreat((await params).slug);
  if (!threat) return { title: "Threat not found" };
  return {
    title: `${threat.name}: what to do`,
    description: `${threat.change} What it looks like, and what a small business should do today and this month.`,
  };
}

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="mt-4 list-decimal space-y-3 pl-6">
      {items.map((s) => (
        <li key={s} className="pl-1">
          {s}
        </li>
      ))}
    </ol>
  );
}

export default async function ThreatPage({ params }: Params) {
  const threat = getThreat((await params).slug);
  if (!threat) notFound();

  const headlines = await getLiveHeadlines({ topic: threat.topic, limit: 4 });
  const tools = threat.tools.map(getTool).filter((t) => t !== undefined);
  const next = THREATS[(THREATS.indexOf(threat) + 1) % THREATS.length];

  return (
    <article>
      <PageHero
        title={threat.name}
        description={threat.intro}
        back={{ href: "/threats", label: "All threats" }}
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-8">
        <div className="max-w-prose space-y-10 text-lg">
          <section>
            <h2 className="text-2xl font-extrabold">What is happening</h2>
            {threat.happening.map((p) => (
              <p key={p} className="mt-4">
                {p}
              </p>
            ))}
          </section>
          <section>
            <h2 className="text-2xl font-extrabold">What to look for</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6">
              {threat.signs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-extrabold">If it has already happened</h2>
            <p className="mt-4">{threat.ifItHappens}</p>
            <p className="mt-4">
              In Australia, the Cyber Security Hotline can help at any hour:{" "}
              <a
                href="tel:1300292371"
                className="font-bold text-blue underline underline-offset-4"
              >
                1300 CYBER1 (1300 292 371)
              </a>
              .
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-extrabold">Sources</h2>
            <ul className="mt-4 space-y-2 text-base">
              {threat.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue underline underline-offset-4"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">
              Checked {THREATS_REVIEWED}. The steps are general guidance, not
              advice for your specific situation.
            </p>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-lg bg-signal p-6 text-lg font-medium text-[#16211D] sm:p-8">
            <h2 className="text-2xl font-extrabold">Do this today</h2>
            <Steps items={threat.today} />
          </section>
          <section className="rounded-lg border bg-card p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold">Do this month</h2>
            <Steps items={threat.month} />
          </section>
          <section className="rounded-lg border bg-card p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold">Free checks</h2>
            <ul className="mt-4 space-y-4">
              {tools.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/tools/${t.slug}`}
                    className="text-lg font-bold text-blue underline-offset-4 hover:underline"
                  >
                    {t.name}
                  </Link>
                  <p className="text-muted-foreground">{t.summary}</p>
                </li>
              ))}
            </ul>
          </section>
          {headlines.length > 0 && (
            <section className="pt-4">
              <h2 className="border-b-2 border-foreground pb-3 text-2xl font-extrabold">
                In the news
              </h2>
              <HeadlineList headlines={headlines} />
            </section>
          )}
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href={`/threats/${next.slug}`}
            className="text-lg font-bold text-blue underline-offset-4 hover:underline"
          >
            Next threat: {next.name}
          </Link>
        </div>
      </div>
    </article>
  );
}

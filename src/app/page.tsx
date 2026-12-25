import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  ClipboardCheck,
  Fish,
  Globe,
  KeyRound,
  Mail,
  Shield,
  ShieldAlert,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { ArticleCard } from "@/components/news/ArticleCard";
import { ArticleListItem } from "@/components/news/ArticleListItem";
import { TopStory } from "@/components/news/TopStory";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";
import { cn } from "@/lib/utils";
import {
  getAnalysisPicks,
  getLatestArticles,
  getTopStory,
  type Article,
} from "@/lib/news/queries";

export const revalidate = 300;

const featuredTools = [
  {
    name: "Email Security Checker",
    slug: "email-security-checker",
    description: "Check SPF, DKIM, and DMARC on your domain.",
    icon: Mail,
  },
  {
    name: "Website Security Scanner",
    slug: "website-security-scanner",
    description: "Scan for SSL issues and missing security headers.",
    icon: Globe,
  },
  {
    name: "Data Breach Checker",
    slug: "data-breach-checker",
    description: "See if your email or domain is in known breaches.",
    icon: ShieldAlert,
  },
  {
    name: "Cyber Risk Score",
    slug: "cyber-risk-score",
    description: "A quick read on your overall cyber risk posture.",
    icon: BarChart3,
  },
];

function TopicStrip({ title, slug, articles }: { title: string; slug: string; articles: Article[] }) {
  if (articles.length === 0) return null;
  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">{title}</h2>
        <Link
          href={`/topics/${slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:underline"
        >
          More <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </div>
  );
}

export default async function Home() {
  const [topStory, latest, ransomware, phishing, analysis] = await Promise.all([
    getTopStory(),
    getLatestArticles({ limit: 14 }),
    getLatestArticles({ topic: "ransomware", limit: 4 }),
    getLatestArticles({ topic: "phishing-email", limit: 4 }),
    getAnalysisPicks(3),
  ]);

  const rail = latest.articles
    .filter((a) => a.id !== topStory?.id)
    .slice(0, 4);
  const grid = latest.articles
    .filter((a) => a.id !== topStory?.id)
    .slice(4, 13);

  const hasNews = Boolean(topStory);

  return (
    <>
      {/* ── Top story module (or hero fallback while feed is empty) ── */}
      {hasNews ? (
        <section className="bg-background py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                  Cybersecurity news for SMEs
                </h1>
                <p className="mt-1 text-muted-foreground">
                  What happened, who&apos;s affected, and what your business should do.
                </p>
              </div>
              <Link
                href="/news"
                className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:underline"
              >
                All news <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">{topStory && <TopStory article={topStory} />}</div>
              <div className="rounded-xl border border-border bg-card px-5 py-2">
                {rail.map((a) => (
                  <ArticleListItem key={a.id} article={a} />
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-navy relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-blue)_0%,_transparent_50%)] opacity-15" />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue/30 bg-blue/10 px-4 py-1.5 text-sm text-blue">
                <Shield className="h-4 w-4" />
                <span>Cybersecurity news &amp; tools for SMEs</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                Cybersecurity Made Simple for <span className="text-blue">SMEs</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-gray-300">
                Daily security news with a plain-English SME angle, free scanning
                tools, and a lightweight GRC platform — built for businesses
                without a security team.
              </p>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Link
                  href="/news"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-12 bg-blue px-8 text-base font-semibold text-white hover:bg-blue/90"
                  )}
                >
                  Read the News <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="/tools"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-12 border-white/20 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
                  )}
                >
                  Try the Free Tools
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Latest news grid ── */}
      {grid.length > 0 && (
        <section className="bg-muted/50 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Latest news</h2>
              <Link
                href="/news"
                className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:underline"
              >
                All news <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {grid.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Topic strips ── */}
      {(ransomware.articles.length > 0 || phishing.articles.length > 0) && (
        <section className="bg-background py-12">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <TopicStrip title="Ransomware" slug="ransomware" articles={ransomware.articles} />
            <TopicStrip
              title="Phishing & Email"
              slug="phishing-email"
              articles={phishing.articles}
            />
          </div>
        </section>
      )}

      {/* ── Analysis & guides ── */}
      {analysis.length > 0 && (
        <section className="bg-muted/50 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Analysis &amp; guides</h2>
              <Link
                href="/news?type=analysis"
                className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:underline"
              >
                More <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {analysis.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Tools promo strip ── */}
      <section className="bg-navy py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Don&apos;t just read about threats — check your exposure
              </h2>
              <p className="mt-2 text-gray-300">
                14 free security tools. No sign-up, results in under 30 seconds.
              </p>
            </div>
            <Link
              href="/tools"
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue hover:underline"
            >
              All 14 free tools <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="group rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/10"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue/20 text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-semibold text-white">{tool.name}</h3>
                  <p className="mt-1 text-sm text-gray-400">{tool.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── GRC promo ── */}
      <section className="bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-6 rounded-xl border border-border bg-card p-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green/10 text-green">
                <ClipboardCheck className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  TrustGRC — compliance without the consultants
                </h2>
                <p className="mt-1 text-muted-foreground">
                  Track controls, risks, and evidence against Essential Eight,
                  ISO 27001, and more. Built for SMEs, free to try in demo mode.
                </p>
              </div>
            </div>
            <Link
              href="/grc"
              className={cn(buttonVariants(), "shrink-0 bg-green text-white hover:bg-green/90")}
            >
              Explore TrustGRC <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <div id="newsletter">
        <NewsletterSignup />
      </div>
    </>
  );
}

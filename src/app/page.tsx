import Link from "next/link";
import { ArticleListItem } from "@/components/news/ArticleListItem";
import { HeadlineList, NoHeadlines } from "@/components/news/HeadlineList";
import { TopStory } from "@/components/news/TopStory";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";
import { GetHelp } from "@/components/threats/GetHelp";
import { ThreatList } from "@/components/threats/ThreatList";
import { getLiveHeadlines } from "@/lib/news/headlines";
import { getLatestArticles, getTopStory } from "@/lib/news/queries";
import { BRIEFING } from "@/lib/threats";

export const revalidate = 300;

const heading =
  "text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-[2.6rem]";
const textLink = "font-semibold text-blue underline-offset-4 hover:underline";

const facts = [
  {
    figure: "A$55,400",
    text: "Average loss a small Australian business reports from one cybercrime.",
    source: "ASD figures via business.gov.au, October 2026",
    url: "https://business.gov.au/news/annual-cyber-threat-report-2025-26",
  },
  {
    figure: "22,364",
    text: "AI-related complaints made to the FBI in 2025, with losses of nearly US$893 million.",
    source: "FBI, April 2026",
    url: "https://www.fbi.gov/news/press-releases/cryptocurrency-and-ai-scams-bilk-americans-of-billions",
  },
  {
    figure: "Months to hours",
    text: "How far AI has cut the time attackers need to use a known software flaw.",
    source: "Verizon breach report, May 2026",
    url: "https://www.verizon.com/about/news/breach-industry-wide-dbir-finds",
  },
];

const checks = [
  { q: "Could someone send email that looks like it is from us?", tool: "Email Spoofing Tester", slug: "spoof-test" },
  { q: "Is our website easy to break into?", tool: "Website Security Scanner", slug: "website-security-scanner" },
  { q: "Would our staff spot a fake?", tool: "Phishing Quiz", slug: "phishing-quiz" },
  { q: "Are there known holes in what we run?", tool: "Vulnerability Scanner", slug: "vulnerability-scanner" },
  { q: "Is our WordPress site safe?", tool: "WordPress Scanner", slug: "wordpress-scanner" },
  { q: "Where do we even start?", tool: "Cyber Risk Score", slug: "cyber-risk-score" },
];

const thisWeek = [
  "Turn on automatic updates for every computer, phone and website plugin.",
  "Switch on multi-factor login or passkeys for email first, then banking and admin accounts.",
  "Agree that any change of bank details is confirmed by a phone call to a known number.",
  "Take down old websites, and remove logins nobody uses.",
  "Restore one file from your backup, to prove that it works.",
];

function Marker({ n }: { n: number }) {
  return (
    <strong className="ml-1 inline-grid size-6 place-items-center rounded-full bg-signal align-text-bottom text-sm text-[#16211D]">
      <span className="sr-only">Clue </span>
      {n}
    </strong>
  );
}

function FakeEmail() {
  return (
    <figure>
      <div className="rounded-lg bg-white p-6 text-[#16211D] sm:p-7">
        <p className="text-lg font-bold">Updated bank details for invoice 2281</p>
        <p className="mt-1 border-b border-[#CDD7D1] pb-4 text-[#4C5B54] [overflow-wrap:anywhere]">
          Dana, Harbour Print &lt;accounts@harbour-prlnt.example&gt;
          <Marker n={1} />
        </p>
        <p className="mt-4">
          Hi Sam, thanks again for the quick turnaround on the March brochures.
        </p>
        <p className="mt-3">
          We have moved banks, so please use the new account on the attached
          invoice.
          <Marker n={2} />
        </p>
        <p className="mt-3">
          Could you get it through before 3 pm today? I&apos;m in meetings, so
          email is best.
          <Marker n={3} />
        </p>
      </div>
      <figcaption className="mt-4 text-white/85">
        <ol className="grid gap-x-6 gap-y-2 sm:grid-cols-3">
          <li><strong className="text-signal">1</strong> One letter is wrong in the address.</li>
          <li><strong className="text-signal">2</strong> New bank details, by email only.</li>
          <li><strong className="text-signal">3</strong> A deadline, and a reason not to call.</li>
        </ol>
        <p className="mt-3 font-semibold text-white">
          We made this one up. The clues are real: call the supplier on a number
          you already have.
        </p>
      </figcaption>
    </figure>
  );
}

export default async function Home() {
  const [topStory, latest, headlines] = await Promise.all([
    getTopStory(),
    getLatestArticles({ limit: 6 }),
    getLiveHeadlines({ limit: 6 }),
  ]);
  const rail = latest.articles.filter((a) => a.id !== topStory?.id).slice(0, 5);

  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <div>
            <h1 className="text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[3.5rem]">
              <span className="block">The email is perfect.</span>{" "}
              <span className="block">That is the problem.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80 sm:text-xl">
              Criminals now use AI to write the email, clone the voice and find
              the hole in your website. See what is happening, what it means for
              a small business, and what to do about it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link
                href="/threats"
                className="rounded-md bg-signal px-6 py-3.5 text-lg font-bold text-[#16211D] transition-colors hover:bg-[#FFC44D]"
              >
                See the top threats
              </Link>
              <Link
                href="/tools"
                className="py-3 text-lg font-semibold underline underline-offset-4 hover:decoration-signal"
              >
                Check your business free
              </Link>
            </div>
          </div>
          <FakeEmail />
        </div>
      </section>

      <section aria-label="Key figures" className="border-b bg-card">
        <dl className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 md:gap-12 lg:px-8">
          {facts.map((f) => (
            <div key={f.figure}>
              <dt className="text-[2.4rem] font-extrabold leading-tight tracking-[-0.03em]">
                {f.figure}
              </dt>
              <dd className="mt-1">
                {f.text}{" "}
                <a
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm text-blue underline underline-offset-4"
                >
                  {f.source}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 className={`${heading} max-w-2xl`}>
            Seven threats, in the order we would tackle them
          </h2>
          <Link href="/threats" className={`${textLink} py-2`}>
            All threats and fixes
          </Link>
        </div>
        <ThreatList />
      </section>

      <section className="border-y bg-card">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <h2 className={heading}>Latest news</h2>
            {topStory ? (
              <div className="mt-6">
                <TopStory article={topStory} />
              </div>
            ) : (
              <div className="mt-6">
                <a
                  href={BRIEFING.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl font-bold leading-snug tracking-tight decoration-signal decoration-2 underline-offset-4 hover:underline sm:text-[1.75rem]"
                >
                  {BRIEFING.title}
                </a>
                <p className="mt-2 text-sm text-muted-foreground">
                  {BRIEFING.source}, {BRIEFING.date}
                </p>
                <div className="mt-5 rounded-lg bg-muted p-5 text-lg">
                  <p>
                    <strong>What it means for you:</strong> {BRIEFING.meaning}
                  </p>
                  <Link
                    href={`/threats/${BRIEFING.threat}`}
                    className={`${textLink} mt-3 inline-block`}
                  >
                    What to do about suppliers
                  </Link>
                </div>
              </div>
            )}
          </div>
          <div>
            {rail.length > 0 ? (
              rail.map((a) => <ArticleListItem key={a.id} article={a} />)
            ) : headlines.length > 0 ? (
              <HeadlineList headlines={headlines} />
            ) : (
              <NoHeadlines />
            )}
            <Link href="/news" className={`${textLink} mt-3 inline-block py-2`}>
              More headlines
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:px-8">
        <div>
          <h2 className={heading}>What worries you most?</h2>
          <p className="mt-4 max-w-sm text-lg text-muted-foreground">
            Pick the closest one. Each check is free and needs no account.
          </p>
          <Link href="/tools" className={`${textLink} mt-3 inline-block py-2`}>
            All 14 free tools
          </Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {checks.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/tools/${c.slug}`}
                className="block h-full rounded-lg border bg-card p-5 transition-colors hover:border-blue"
              >
                <span className="block text-lg font-semibold leading-snug">{c.q}</span>
                <span className="mt-1.5 block font-semibold text-blue">{c.tool}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-signal text-[#16211D]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-16 lg:px-8">
          <h2 className={heading}>Five things to do this week</h2>
          <ol className="list-decimal space-y-3 pl-6 text-lg font-medium sm:text-xl">
            {thisWeek.map((s) => (
              <li key={s} className="pl-1">
                {s}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold sm:text-3xl">
          Need to prove it to a customer or insurer?
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          TrustGRC keeps your controls, risks and evidence in one place, against
          frameworks such as the Essential Eight and ISO 27001. You can try the
          demo free.
        </p>
        <Link href="/grc" className={`${textLink} mt-3 inline-block py-2 text-lg`}>
          Look at TrustGRC
        </Link>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <GetHelp />
          <div id="newsletter" className="scroll-mt-24">
            <NewsletterSignup />
          </div>
        </div>
      </section>
    </>
  );
}

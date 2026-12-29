# SME Security

Cybersecurity news portal, free security tools, and TrustGRC compliance app for
small and medium businesses — smesecurity.com. Modeled on the ISMG /
bankinfosecurity.com information architecture, focused on SMEs.

## What's in here

| Area | Route | Description |
|---|---|---|
| News portal | `/news`, `/news/[slug]`, `/topics/*` | AI-aggregated security news rewritten with an SME angle |
| Free tools | `/tools/*` | 14 self-service security scanners |
| TrustGRC | `/grc` | Compliance sub-app (own layout + auth, demo mode by default) |
| Membership | `/register`, `/login`, `/account` | Free Supabase-auth membership; gates premium analysis |
| Resources | `/resources` | Policy templates behind email capture |

## Threats, headlines and look

- `src/lib/threats.ts` holds the seven threats, their sources and the home page
  story. Check the facts and the review date there when new reports come out.
- `src/lib/news/headlines.ts` shows live headlines (title, source, date, link)
  straight from the public feeds, AI stories first. They fill the news pages
  until the news engine below has published stories of its own.
- Colours are set in `src/app/globals.css`. The names `navy` and `blue` are
  historic: they are now deep green and action green.

## TrustGRC gap analysis data

`src/data/scf-crosswalk.json` holds Secure Controls Framework mappings, © Secure
Controls Framework Council, LLC, unmodified under
[CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/legalcode.en). Do not
edit its values, and keep the credit on the crosswalk page. Rebuild it with
`python scripts/extract-strm.py <STRM folder or zip>`. The same script writes
`scf-strm.json`, which quotes other bodies' standards and must stay out of git.

## News engine

RSS feeds (BleepingComputer, The Hacker News, Krebs, SecurityWeek, Help Net
Security, The Record, CISA, ACSC) → Claude (`claude-haiku-4-5`) rewrites each
item as an original 250–450-word brief with a "Why it matters to your
business" section, topic classification, and SME severity → published to
Supabase → rendered with ISR.

- Only feed title + summary are used (never scraped article bodies); every
  story links back to the original source.
- Dedup/resume via `articles.guid_hash`; failed rewrites retry up to 3 times.
- ~$0.005 per article; a 12-article run costs well under $0.10.

### Running ingestion

```bash
npx tsx scripts/ingest-news.ts --dry-run   # fetch feeds only
npx tsx scripts/ingest-news.ts --max=3     # small test run
npx tsx scripts/ingest-news.ts             # normal run (12 rewrites)
```

Production: Vercel cron (see `vercel.json`) hits `GET /api/news/ingest` once a day at 20:00 UTC
(7 am Melbourne in summer, 6 am in winter; the free Vercel plan only allows
daily jobs) with `Authorization: Bearer $CRON_SECRET`. Manual trigger:
`POST /api/news/ingest` with `x-admin-key: $NEWS_ADMIN_KEY`.

### Importing the legacy blog

```bash
npx tsx scripts/import-blog.ts   # 9 MDX posts -> articles (article_type=analysis)
```

Old `/blog/*` URLs 308-redirect to `/news/*` (see `next.config.ts`).

## Setup

1. `npm install`
2. Create a Supabase project and paste `supabase/migrations/003_news_schema.sql`
   into the SQL editor. Don't run `001` or `002`: the site reads that data from
   files, `001` needs tables that don't exist yet, and `002` would make licensed
   SCF text publicly readable.
3. Fill `.env.local`:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public reads + auth |
| `SUPABASE_SERVICE_ROLE_KEY` | Ingestion pipeline writes (server only) |
| `ANTHROPIC_API_KEY` | Claude rewrites |
| `NEWS_ADMIN_KEY` | Manual ingest trigger auth |
| `CRON_SECRET` | Vercel cron auth |
| `RESEND_API_KEY` / `RESEND_FROM_EMAIL` | All forms (they show an error until the key is set) |
| `RESEND_AUDIENCE_ID` | Newsletter sign-ups and sending |
| `NOTIFY_EMAIL` | Receives contact enquiries and replies; must be a working mailbox |
| `NEWSLETTER_ADMIN_KEY` | Newsletter admin console |
| `HIBP_API_KEY` | Data-breach checker tool |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO/RSS |

Without Supabase keys the site runs in demo mode: news modules hide, the
homepage falls back to a hero, membership is disabled, and TrustGRC uses its
built-in demo store.

TrustGRC stays in demo mode even with Supabase connected, because its account
tables aren't built yet (`src/lib/grc/data-provider.ts`). Its AI guidance uses
`ANTHROPIC_API_KEY` from a public endpoint with hourly limits, so give the key its
own Claude Console workspace with a monthly spend limit.

4. `npm run dev`

In Supabase Auth settings, add `https://<your-domain>/auth/callback` (and the
localhost equivalent) to the redirect allow-list.

## Notable paths

- `src/lib/news/` — feeds, Claude rewrite, ingest orchestration, public queries
- `src/components/news/` — article cards, top story, severity badges, premium gate
- `src/app/api/news/ingest/` — cron + admin ingestion endpoint
- `supabase/migrations/003_news_schema.sql` — news + membership schema (RLS)
- `src/content/blog/` — legacy MDX (imported as analysis; kept as archive)

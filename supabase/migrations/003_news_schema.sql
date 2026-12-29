-- ============================================================
-- 003: News portal schema — sources, topics, articles, profiles
-- Apply by pasting this file into the Supabase SQL editor
-- ============================================================

-- ── news_sources: RSS feeds we ingest ───────────────────────
create table if not exists news_sources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  feed_url text not null unique,
  homepage_url text,
  active boolean not null default true,
  last_fetched_at timestamptz,
  last_status text,
  etag text,
  last_modified text,
  created_at timestamptz not null default now()
);

-- ── topics ──────────────────────────────────────────────────
create table if not exists topics (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  sort_order smallint not null default 0
);

-- ── articles ────────────────────────────────────────────────
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  guid_hash text not null unique,
  status text not null default 'pending'
    check (status in ('pending', 'published', 'failed', 'skipped')),
  article_type text not null default 'news'
    check (article_type in ('news', 'analysis')),
  title text,
  dek text,
  body_md text,
  why_it_matters jsonb,
  severity text
    check (severity is null or severity in ('info', 'low', 'medium', 'high', 'critical')),
  is_premium boolean not null default false,
  source_id uuid references news_sources(id) on delete set null,
  source_name text,
  source_url text,
  source_title text,
  source_published_at timestamptz,
  published_at timestamptz,
  author text not null default 'SME Security News Desk',
  model text,
  input_tokens int,
  output_tokens int,
  attempts int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  search tsvector generated always as (
    to_tsvector('english',
      coalesce(title, '') || ' ' || coalesce(dek, '') || ' ' || coalesce(body_md, ''))
  ) stored
);

create index if not exists articles_published_idx
  on articles (published_at desc) where status = 'published';
create index if not exists articles_status_idx
  on articles (status, created_at);
create index if not exists articles_search_idx
  on articles using gin (search);

-- ── article_topics ──────────────────────────────────────────
create table if not exists article_topics (
  article_id uuid references articles(id) on delete cascade,
  topic_id uuid references topics(id) on delete cascade,
  primary key (article_id, topic_id)
);

create index if not exists article_topics_topic_idx on article_topics (topic_id);

-- ── profiles: free membership ───────────────────────────────
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  company text,
  newsletter_opt_in boolean not null default false,
  created_at timestamptz not null default now()
);

create or replace function handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ── RLS ─────────────────────────────────────────────────────
alter table news_sources enable row level security;
alter table topics enable row level security;
alter table articles enable row level security;
alter table article_topics enable row level security;
alter table profiles enable row level security;

-- Public can read published articles only; writes are service-role only.
create policy "Published articles are public"
  on articles for select to anon, authenticated
  using (status = 'published');

create policy "Topics are public"
  on topics for select to anon, authenticated
  using (true);

create policy "Article-topic links are public"
  on article_topics for select to anon, authenticated
  using (true);

-- news_sources: no policies — service-role access only.

create policy "Users can view own profile"
  on profiles for select to authenticated
  using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ── API permissions ─────────────────────────────────────────
-- New Supabase projects give the API no access to new tables, so each role
-- gets exactly what it needs. The policies above still decide which rows.
revoke all on news_sources, topics, articles, article_topics, profiles
  from anon, authenticated;

grant select on articles, topics, article_topics to anon, authenticated;
grant select on profiles to authenticated;
grant update (full_name, company, newsletter_opt_in) on profiles to authenticated;

grant select, insert, update, delete
  on news_sources, topics, articles, article_topics, profiles
  to service_role;

-- ── Seed topics ─────────────────────────────────────────────
insert into topics (slug, name, description, sort_order) values
  ('ransomware', 'Ransomware', 'Ransomware attacks, extortion trends, and how small businesses can prepare and recover.', 1),
  ('phishing-email', 'Phishing & Email', 'Phishing campaigns, business email compromise, and email security for SMEs.', 2),
  ('data-breaches', 'Data Breaches', 'Breach disclosures and incidents, and what they mean for the businesses affected.', 3),
  ('scams-fraud', 'Scams & Fraud', 'Payment fraud, invoice scams, social engineering, and financial cybercrime targeting SMEs.', 4),
  ('cloud-saas', 'Cloud & SaaS', 'Security of the cloud apps small businesses run on — Microsoft 365, Google Workspace, and SaaS platforms.', 5),
  ('vendor-supply-chain', 'Vendors & Supply Chain', 'Third-party and supply-chain risk: when your providers get breached, so do you.', 6),
  ('compliance-privacy', 'Compliance & Privacy', 'Privacy law, regulation, and compliance obligations for small and medium enterprises.', 7),
  ('ai-security', 'AI Security', 'AI-powered threats and defences, and safe AI adoption for smaller organisations.', 8)
on conflict (slug) do nothing;

-- ── Seed news sources ───────────────────────────────────────
insert into news_sources (name, feed_url, homepage_url) values
  ('BleepingComputer', 'https://www.bleepingcomputer.com/feed/', 'https://www.bleepingcomputer.com'),
  ('The Hacker News', 'https://feeds.feedburner.com/TheHackersNews', 'https://thehackernews.com'),
  ('Krebs on Security', 'https://krebsonsecurity.com/feed/', 'https://krebsonsecurity.com'),
  ('SecurityWeek', 'https://www.securityweek.com/feed/', 'https://www.securityweek.com'),
  ('Help Net Security', 'https://www.helpnetsecurity.com/feed/', 'https://www.helpnetsecurity.com'),
  ('The Record', 'https://therecord.media/feed/', 'https://therecord.media'),
  ('CISA Advisories', 'https://www.cisa.gov/cybersecurity-advisories/all.xml', 'https://www.cisa.gov'),
  ('ACSC Alerts', 'https://www.cyber.gov.au/rss/alerts', 'https://www.cyber.gov.au')
on conflict (feed_url) do nothing;

export interface FeedSource {
  name: string;
  feedUrl: string;
  homepageUrl: string;
}

/**
 * Fallback feed list — the DB `news_sources` table (seeded by migration 003)
 * is the source of truth; this list is used when the table is empty or
 * unreachable.
 */
export const DEFAULT_FEEDS: FeedSource[] = [
  {
    name: "BleepingComputer",
    feedUrl: "https://www.bleepingcomputer.com/feed/",
    homepageUrl: "https://www.bleepingcomputer.com",
  },
  {
    name: "The Hacker News",
    feedUrl: "https://feeds.feedburner.com/TheHackersNews",
    homepageUrl: "https://thehackernews.com",
  },
  {
    name: "Krebs on Security",
    feedUrl: "https://krebsonsecurity.com/feed/",
    homepageUrl: "https://krebsonsecurity.com",
  },
  {
    name: "SecurityWeek",
    feedUrl: "https://www.securityweek.com/feed/",
    homepageUrl: "https://www.securityweek.com",
  },
  {
    name: "Help Net Security",
    feedUrl: "https://www.helpnetsecurity.com/feed/",
    homepageUrl: "https://www.helpnetsecurity.com",
  },
  {
    name: "The Record",
    feedUrl: "https://therecord.media/feed/",
    homepageUrl: "https://therecord.media",
  },
  {
    name: "CISA Advisories",
    feedUrl: "https://www.cisa.gov/cybersecurity-advisories/all.xml",
    homepageUrl: "https://www.cisa.gov",
  },
  {
    name: "ACSC Alerts",
    feedUrl: "https://www.cyber.gov.au/rss/alerts",
    homepageUrl: "https://www.cyber.gov.au",
  },
];

export const TOPIC_SLUGS = [
  "ransomware",
  "phishing-email",
  "data-breaches",
  "scams-fraud",
  "cloud-saas",
  "vendor-supply-chain",
  "compliance-privacy",
  "ai-security",
] as const;

export type TopicSlug = (typeof TOPIC_SLUGS)[number];

export const SEVERITIES = ["info", "low", "medium", "high", "critical"] as const;
export type Severity = (typeof SEVERITIES)[number];

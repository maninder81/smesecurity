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

/**
 * Fallback topic list, mirroring the `topics` rows seeded by migration 003.
 * Used when the table is empty or unreachable so topic links never 404.
 */
export const DEFAULT_TOPICS: {
  slug: TopicSlug;
  name: string;
  description: string;
  sortOrder: number;
}[] = [
  {
    slug: "ai-security",
    name: "AI Security",
    description:
      "Attacks that use AI, attacks on AI tools, and how smaller organisations can use AI safely.",
    sortOrder: 0,
  },
  {
    slug: "ransomware",
    name: "Ransomware",
    description:
      "Ransomware attacks, extortion trends, and how small businesses can prepare and recover.",
    sortOrder: 1,
  },
  {
    slug: "phishing-email",
    name: "Phishing & Email",
    description:
      "Phishing campaigns, business email compromise, and email security for SMEs.",
    sortOrder: 2,
  },
  {
    slug: "data-breaches",
    name: "Data Breaches",
    description:
      "Breach disclosures and incidents, and what they mean for the businesses affected.",
    sortOrder: 3,
  },
  {
    slug: "scams-fraud",
    name: "Scams & Fraud",
    description:
      "Payment fraud, invoice scams, social engineering, and financial cybercrime targeting SMEs.",
    sortOrder: 4,
  },
  {
    slug: "cloud-saas",
    name: "Cloud & SaaS",
    description:
      "Security of the cloud apps small businesses run on — Microsoft 365, Google Workspace, and SaaS platforms.",
    sortOrder: 5,
  },
  {
    slug: "vendor-supply-chain",
    name: "Vendors & Supply Chain",
    description:
      "Third-party and supply-chain risk: when your providers get breached, so do you.",
    sortOrder: 6,
  },
  {
    slug: "compliance-privacy",
    name: "Compliance & Privacy",
    description:
      "Privacy law, regulation, and compliance obligations for small and medium enterprises.",
    sortOrder: 7,
  },
];

export const SEVERITIES = ["info", "low", "medium", "high", "critical"] as const;
export type Severity = (typeof SEVERITIES)[number];

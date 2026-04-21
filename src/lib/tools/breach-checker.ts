// ── Types ────────────────────────────────────────────────────────────────────

export interface Breach {
  name: string;
  domain: string;
  breachDate: string;
  addedDate: string;
  pwnCount: number;
  description: string;
  dataClasses: string[];
  isVerified: boolean;
}

export interface BreachResult {
  found: boolean;
  count: number;
  breaches: Breach[];
  isDemo: boolean;
}

// ── Constants ────────────────────────────────────────────────────────────────

const HIBP_API_BASE = "https://haveibeenpwned.com/api/v3";
const USER_AGENT = "SMESecurity-BreachChecker";

// ── Demo Data ────────────────────────────────────────────────────────────────

const DEMO_BREACHES: Breach[] = [
  {
    name: "ExampleSocialMedia",
    domain: "examplesocial.com",
    breachDate: "2022-09-14",
    addedDate: "2022-11-02",
    pwnCount: 4_200_000,
    description:
      "In September 2022, the social media platform ExampleSocial suffered a data breach that exposed 4.2 million user accounts. The compromised data included email addresses, usernames, and bcrypt password hashes.",
    dataClasses: ["Email addresses", "Passwords", "Usernames", "IP addresses"],
    isVerified: true,
  },
  {
    name: "DemoRetailer",
    domain: "demoretailer.com",
    breachDate: "2021-03-22",
    addedDate: "2021-06-15",
    pwnCount: 890_000,
    description:
      "In March 2021, the online retailer DemoRetailer was breached, exposing customer records including names, email addresses, phone numbers, and physical addresses.",
    dataClasses: [
      "Email addresses",
      "Names",
      "Phone numbers",
      "Physical addresses",
    ],
    isVerified: true,
  },
  {
    name: "SampleForum",
    domain: "sampleforum.net",
    breachDate: "2019-07-08",
    addedDate: "2019-12-01",
    pwnCount: 1_500_000,
    description:
      "In July 2019, the online forum SampleForum was compromised. The breach exposed email addresses, usernames, and MD5 password hashes for 1.5 million accounts.",
    dataClasses: ["Email addresses", "Passwords", "Usernames"],
    isVerified: true,
  },
];

// ── HIBP API Client ──────────────────────────────────────────────────────────

interface HibpBreach {
  Name: string;
  Domain: string;
  BreachDate: string;
  AddedDate: string;
  PwnCount: number;
  Description: string;
  DataClasses: string[];
  IsVerified: boolean;
}

function mapHibpBreach(raw: HibpBreach): Breach {
  return {
    name: raw.Name,
    domain: raw.Domain,
    breachDate: raw.BreachDate,
    addedDate: raw.AddedDate,
    pwnCount: raw.PwnCount,
    description: raw.Description,
    dataClasses: raw.DataClasses,
    isVerified: raw.IsVerified,
  };
}

// ── Main Export ──────────────────────────────────────────────────────────────

export async function checkBreaches(email: string): Promise<BreachResult> {
  const apiKey = process.env.HIBP_API_KEY;

  // If no API key is configured, return demo data
  if (!apiKey) {
    return {
      found: true,
      count: DEMO_BREACHES.length,
      breaches: DEMO_BREACHES,
      isDemo: true,
    };
  }

  // Call the HIBP API v3
  const encodedEmail = encodeURIComponent(email);
  const url = `${HIBP_API_BASE}/breachedaccount/${encodedEmail}?truncateResponse=false`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "hibp-api-key": apiKey,
      "user-agent": USER_AGENT,
    },
  });

  // 404 = no breaches found — this is a success case
  if (response.status === 404) {
    return {
      found: false,
      count: 0,
      breaches: [],
      isDemo: false,
    };
  }

  // 429 = rate limited by HIBP
  if (response.status === 429) {
    const retryAfter = response.headers.get("retry-after");
    throw new Error(
      `Rate limited by the breach database. Please try again in ${retryAfter ?? "a few"} seconds.`
    );
  }

  // Any other non-OK status
  if (!response.ok) {
    throw new Error(
      `Breach check failed (HTTP ${response.status}). Please try again later.`
    );
  }

  const rawBreaches: HibpBreach[] = await response.json();
  const breaches = rawBreaches.map(mapHibpBreach);

  return {
    found: breaches.length > 0,
    count: breaches.length,
    breaches,
    isDemo: false,
  };
}

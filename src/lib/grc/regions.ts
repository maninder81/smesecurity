import type { Region, FrameworkRecommendation, IndustryType } from "./types";

// ── Country → Region Mapping ──────────────────────────────────────

export const countryToRegion: Record<string, Region> = {
  // Asia-Pacific
  AU: "au", NZ: "nz", SG: "sg", MY: "my", IN: "in",
  JP: "global", KR: "global", PH: "global", ID: "global", TH: "global",
  // North America
  US: "us", CA: "ca",
  // Europe (GDPR zone)
  GB: "gb",
  DE: "eu", FR: "eu", NL: "eu", IE: "eu", ES: "eu", IT: "eu",
  BE: "eu", AT: "eu", SE: "eu", DK: "eu", FI: "eu", NO: "eu",
  PL: "eu", PT: "eu", CZ: "eu", RO: "eu", HU: "eu", GR: "eu",
  BG: "eu", HR: "eu", SK: "eu", SI: "eu", LT: "eu", LV: "eu",
  EE: "eu", CY: "eu", LU: "eu", MT: "eu",
  // Middle East & Africa
  AE: "ae", SA: "ae", ZA: "za",
};

export function getRegion(countryCode: string): Region {
  return countryToRegion[countryCode] ?? "global";
}

// ── Country → Registration Label ──────────────────────────────────

export const countryToRegistrationLabel: Record<string, string> = {
  AU: "ABN",
  NZ: "NZBN",
  US: "EIN",
  CA: "BN",
  GB: "CRN",
  DE: "HRB",
  FR: "SIREN",
  IN: "GSTIN",
  SG: "UEN",
  MY: "SSM",
  AE: "Trade Licence",
  ZA: "Registration Number",
};

// ── Country → Currency ────────────────────────────────────────────

export const countryToCurrency: Record<string, string> = {
  AU: "AUD", NZ: "NZD", US: "USD", CA: "CAD",
  GB: "GBP", IN: "INR", SG: "SGD", MY: "MYR",
  AE: "AED", ZA: "ZAR",
};

export function getCurrency(countryCode: string): string {
  if (countryToCurrency[countryCode]) return countryToCurrency[countryCode];
  const region = getRegion(countryCode);
  if (region === "eu") return "EUR";
  return "USD";
}

// ── Country → Locale ──────────────────────────────────────────────

export const countryToLocale: Record<string, string> = {
  AU: "en-AU", NZ: "en-NZ", US: "en-US", CA: "en-CA",
  GB: "en-GB", DE: "de-DE", FR: "fr-FR", IN: "en-IN",
  SG: "en-SG", MY: "en-MY", AE: "en-AE", ZA: "en-ZA",
  NL: "nl-NL", ES: "es-ES", IT: "it-IT",
};

export function getLocale(countryCode: string): string {
  return countryToLocale[countryCode] ?? "en-US";
}

// ── Country → Timezone ────────────────────────────────────────────

export const countryToTimezone: Record<string, string> = {
  AU: "Australia/Sydney", NZ: "Pacific/Auckland",
  US: "America/New_York", CA: "America/Toronto",
  GB: "Europe/London", DE: "Europe/Berlin", FR: "Europe/Paris",
  IN: "Asia/Kolkata", SG: "Asia/Singapore", MY: "Asia/Kuala_Lumpur",
  AE: "Asia/Dubai", ZA: "Africa/Johannesburg",
};

// ── Country List ──────────────────────────────────────────────────

export interface CountryOption {
  code: string;
  name: string;
  flag: string;
}

export const COUNTRIES: CountryOption[] = [
  { code: "AU", name: "Australia", flag: "\ud83c\udde6\ud83c\uddfa" },
  { code: "AT", name: "Austria", flag: "\ud83c\udde6\ud83c\uddf9" },
  { code: "BE", name: "Belgium", flag: "\ud83c\udde7\ud83c\uddea" },
  { code: "BG", name: "Bulgaria", flag: "\ud83c\udde7\ud83c\uddec" },
  { code: "CA", name: "Canada", flag: "\ud83c\udde8\ud83c\udde6" },
  { code: "HR", name: "Croatia", flag: "\ud83c\udded\ud83c\uddf7" },
  { code: "CY", name: "Cyprus", flag: "\ud83c\udde8\ud83c\uddfe" },
  { code: "CZ", name: "Czech Republic", flag: "\ud83c\udde8\ud83c\uddff" },
  { code: "DK", name: "Denmark", flag: "\ud83c\udde9\ud83c\uddf0" },
  { code: "EE", name: "Estonia", flag: "\ud83c\uddea\ud83c\uddea" },
  { code: "FI", name: "Finland", flag: "\ud83c\uddeb\ud83c\uddee" },
  { code: "FR", name: "France", flag: "\ud83c\uddeb\ud83c\uddf7" },
  { code: "DE", name: "Germany", flag: "\ud83c\udde9\ud83c\uddea" },
  { code: "GR", name: "Greece", flag: "\ud83c\uddec\ud83c\uddf7" },
  { code: "HU", name: "Hungary", flag: "\ud83c\udded\ud83c\uddfa" },
  { code: "IN", name: "India", flag: "\ud83c\uddee\ud83c\uddf3" },
  { code: "ID", name: "Indonesia", flag: "\ud83c\uddee\ud83c\udde9" },
  { code: "IE", name: "Ireland", flag: "\ud83c\uddee\ud83c\uddea" },
  { code: "IT", name: "Italy", flag: "\ud83c\uddee\ud83c\uddf9" },
  { code: "JP", name: "Japan", flag: "\ud83c\uddef\ud83c\uddf5" },
  { code: "KR", name: "South Korea", flag: "\ud83c\uddf0\ud83c\uddf7" },
  { code: "LV", name: "Latvia", flag: "\ud83c\uddf1\ud83c\uddfb" },
  { code: "LT", name: "Lithuania", flag: "\ud83c\uddf1\ud83c\uddf9" },
  { code: "LU", name: "Luxembourg", flag: "\ud83c\uddf1\ud83c\uddfa" },
  { code: "MY", name: "Malaysia", flag: "\ud83c\uddf2\ud83c\uddfe" },
  { code: "MT", name: "Malta", flag: "\ud83c\uddf2\ud83c\uddf9" },
  { code: "NL", name: "Netherlands", flag: "\ud83c\uddf3\ud83c\uddf1" },
  { code: "NZ", name: "New Zealand", flag: "\ud83c\uddf3\ud83c\uddff" },
  { code: "NO", name: "Norway", flag: "\ud83c\uddf3\ud83c\uddf4" },
  { code: "PH", name: "Philippines", flag: "\ud83c\uddf5\ud83c\udded" },
  { code: "PL", name: "Poland", flag: "\ud83c\uddf5\ud83c\uddf1" },
  { code: "PT", name: "Portugal", flag: "\ud83c\uddf5\ud83c\uddf9" },
  { code: "RO", name: "Romania", flag: "\ud83c\uddf7\ud83c\uddf4" },
  { code: "SA", name: "Saudi Arabia", flag: "\ud83c\uddf8\ud83c\udde6" },
  { code: "SG", name: "Singapore", flag: "\ud83c\uddf8\ud83c\uddec" },
  { code: "SK", name: "Slovakia", flag: "\ud83c\uddf8\ud83c\uddf0" },
  { code: "SI", name: "Slovenia", flag: "\ud83c\uddf8\ud83c\uddee" },
  { code: "ZA", name: "South Africa", flag: "\ud83c\uddff\ud83c\udde6" },
  { code: "ES", name: "Spain", flag: "\ud83c\uddea\ud83c\uddf8" },
  { code: "SE", name: "Sweden", flag: "\ud83c\uddf8\ud83c\uddea" },
  { code: "TH", name: "Thailand", flag: "\ud83c\uddf9\ud83c\udded" },
  { code: "AE", name: "United Arab Emirates", flag: "\ud83c\udde6\ud83c\uddea" },
  { code: "GB", name: "United Kingdom", flag: "\ud83c\uddec\ud83c\udde7" },
  { code: "US", name: "United States", flag: "\ud83c\uddfa\ud83c\uddf8" },
];

// ── Framework Recommendation Engine ───────────────────────────────

export function getRecommendations(
  region: Region,
  industry: IndustryType
): FrameworkRecommendation[] {
  const recs: FrameworkRecommendation[] = [];

  // Global — recommended for everyone
  recs.push({
    slug: "cyber-insurance-readiness",
    reason:
      "Prepare for your cyber insurance application or renewal \u2014 insurers worldwide are tightening requirements",
    priority: "recommended",
  });
  recs.push({
    slug: "cis-controls-lite",
    reason:
      "The global gold standard for cyber security basics \u2014 applicable to any business, anywhere",
    priority: "recommended",
  });

  // Australia
  if (region === "au") {
    recs.push({
      slug: "essential-eight",
      reason:
        "The Australian government\u2019s recommended cyber security baseline \u2014 strongly recommended for all Australian businesses",
      priority: "essential",
    });
    recs.push({
      slug: "au-privacy-act",
      reason:
        "The Privacy Act 1988 and Australian Privacy Principles apply to most businesses \u2014 required for health service providers and businesses with turnover over $3M",
      priority: "recommended",
    });
  }

  // United Kingdom
  if (region === "gb") {
    recs.push({
      slug: "uk-cyber-essentials",
      reason:
        "UK government-backed certification \u2014 required for many government contracts",
      priority: "essential",
    });
  }

  // United States
  if (region === "us") {
    recs.push({
      slug: "nist-csf-lite",
      reason:
        "The NIST Cybersecurity Framework is the most widely adopted US security standard",
      priority: "essential",
    });
    if (industry === "healthcare") {
      recs.push({
        slug: "hipaa-lite",
        reason:
          "HIPAA compliance is mandatory for businesses handling protected health information",
        priority: "essential",
      });
    }
  }

  // EU
  if (region === "eu") {
    recs.push({
      slug: "gdpr-lite",
      reason:
        "The General Data Protection Regulation applies to all EU businesses handling personal data",
      priority: "essential",
    });
  }

  // Canada
  if (region === "ca") {
    recs.push({
      slug: "pipeda-lite",
      reason:
        "Canada\u2019s federal privacy law applies to private-sector organisations handling personal information",
      priority: "essential",
    });
  }

  // India
  if (region === "in") {
    recs.push({
      slug: "india-dpdp",
      reason:
        "The Digital Personal Data Protection Act 2023 applies to businesses processing digital personal data in India",
      priority: "essential",
    });
  }

  // Singapore
  if (region === "sg") {
    recs.push({
      slug: "sg-pdpa",
      reason:
        "The Personal Data Protection Act governs the collection, use, and disclosure of personal data in Singapore",
      priority: "essential",
    });
  }

  // Malaysia
  if (region === "my") {
    recs.push({
      slug: "my-pdpa",
      reason:
        "Malaysia\u2019s Personal Data Protection Act 2010 applies to commercial transactions involving personal data",
      priority: "essential",
    });
  }

  // UAE
  if (region === "ae") {
    recs.push({
      slug: "uae-pdp",
      reason:
        "UAE Federal Data Protection Law applies to businesses processing personal data in the UAE",
      priority: "essential",
    });
  }

  // South Africa
  if (region === "za") {
    recs.push({
      slug: "za-popia",
      reason:
        "The Protection of Personal Information Act governs how personal information must be processed in South Africa",
      priority: "essential",
    });
  }

  // SOC 2 — recommended for technology and professional services companies globally
  if (
    industry === "technology" ||
    industry === "professional_services" ||
    industry === "finance"
  ) {
    recs.push({
      slug: "soc2-lite",
      reason:
        "SOC 2 is widely required by enterprise customers — demonstrates trust in your security, availability, and confidentiality controls",
      priority: "recommended",
    });
  }

  // ISO 27001 — recommended for larger SMEs and those selling to enterprise/government
  if (
    industry === "technology" ||
    industry === "professional_services" ||
    industry === "finance" ||
    industry === "healthcare"
  ) {
    recs.push({
      slug: "iso27001-lite",
      reason:
        "ISO 27001 is the internationally recognised information security management standard \u2014 increasingly required for enterprise and government contracts",
      priority: "optional",
    });
  }

  return recs;
}

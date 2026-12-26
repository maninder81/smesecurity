export interface ToolEntry {
  slug: string;
  name: string;
  summary: string;
}

export interface ToolGroup {
  question: string;
  tools: ToolEntry[];
}

/** The free tools, grouped by the question a business owner would ask. */
export const TOOL_GROUPS: ToolGroup[] = [
  {
    question: "Can someone get in through our website?",
    tools: [
      {
        slug: "website-security-scanner",
        name: "Website Security Scanner",
        summary: "Finds certificate, security header and setup problems.",
      },
      {
        slug: "vulnerability-scanner",
        name: "Vulnerability Scanner",
        summary: "Looks for exposed files, open ports and known flaws.",
      },
      {
        slug: "wordpress-scanner",
        name: "WordPress Scanner",
        summary: "Checks a WordPress site for common weak spots.",
      },
      {
        slug: "ssl-monitor",
        name: "SSL Certificate Monitor",
        summary: "Shows when your certificate runs out and if HTTPS is set up well.",
      },
      {
        slug: "api-checker",
        name: "API Security Checker",
        summary: "Checks the basic safety settings of a public API.",
      },
    ],
  },
  {
    question: "Could someone pretend to be us?",
    tools: [
      {
        slug: "email-security-checker",
        name: "Email Security Checker",
        summary: "Checks SPF, DKIM and DMARC, the settings that stop fake email.",
      },
      {
        slug: "spoof-test",
        name: "Email Spoofing Tester",
        summary: "Shows how easily your address could be faked.",
      },
      {
        slug: "dns-health",
        name: "DNS Health Checker",
        summary: "Finds mistakes in your domain's records.",
      },
      {
        slug: "domain-intel",
        name: "Domain Intelligence",
        summary: "Looks up who holds a domain and how it is set up.",
      },
    ],
  },
  {
    question: "Are our logins and data safe?",
    tools: [
      {
        slug: "password-strength-analyser",
        name: "Password Strength Analyser",
        summary: "Estimates how long a password would last.",
      },
      {
        slug: "data-breach-checker",
        name: "Data Breach Checker",
        summary: "Checks for known breaches involving an email address.",
      },
      {
        slug: "cloud-exposure",
        name: "Cloud Exposure Scanner",
        summary: "Looks for cloud storage left open to the public.",
      },
    ],
  },
  {
    question: "Is our team ready?",
    tools: [
      {
        slug: "phishing-quiz",
        name: "Phishing Quiz",
        summary: "Practise spotting a fake before a real one costs you.",
      },
      {
        slug: "cyber-risk-score",
        name: "Cyber Risk Score",
        summary: "Answer a few questions and see where to start.",
      },
    ],
  },
];

export const ALL_TOOLS: ToolEntry[] = TOOL_GROUPS.flatMap((g) => g.tools);

export function getTool(slug: string): ToolEntry | undefined {
  return ALL_TOOLS.find((t) => t.slug === slug);
}

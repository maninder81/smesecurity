import { MetadataRoute } from "next";
import { TOPIC_SLUGS } from "@/lib/news/feeds";
import { THREATS } from "@/lib/threats";
import { getRecentSlugs } from "@/lib/news/queries";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://smesecurity.com";

const STATIC_PAGES: Array<{
  path: string;
  changeFrequency: "hourly" | "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
}> = [
  { path: "", changeFrequency: "hourly", priority: 1.0 },
  { path: "/threats", changeFrequency: "weekly", priority: 0.9 },
  { path: "/news", changeFrequency: "hourly", priority: 0.9 },
  { path: "/topics", changeFrequency: "daily", priority: 0.8 },
  { path: "/tools", changeFrequency: "weekly", priority: 0.9 },
  { path: "/resources", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "monthly", priority: 0.7 },
  { path: "/grc", changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/register", changeFrequency: "yearly", priority: 0.5 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

const TOOL_SLUGS = [
  "email-security-checker",
  "website-security-scanner",
  "password-strength-analyser",
  "data-breach-checker",
  "dns-health",
  "ssl-monitor",
  "phishing-quiz",
  "cyber-risk-score",
  "spoof-test",
  "vulnerability-scanner",
  "domain-intel",
  "cloud-exposure",
  "api-checker",
  "wordpress-scanner",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => ({
    url: `${BASE_URL}${page.path}`,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const toolRoutes: MetadataRoute.Sitemap = TOOL_SLUGS.map((slug) => ({
    url: `${BASE_URL}/tools/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const topicRoutes: MetadataRoute.Sitemap = TOPIC_SLUGS.map((slug) => ({
    url: `${BASE_URL}/topics/${slug}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const threatRoutes: MetadataRoute.Sitemap = THREATS.map((t) => ({
    url: `${BASE_URL}/threats/${t.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articleSlugs = await getRecentSlugs(500);
  const articleRoutes: MetadataRoute.Sitemap = articleSlugs.map((slug) => ({
    url: `${BASE_URL}/news/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...threatRoutes, ...toolRoutes, ...topicRoutes, ...articleRoutes];
}

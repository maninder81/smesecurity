import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free WordPress Security Scanner — Check Your WordPress Site for Risks",
  description:
    "Scan your WordPress website for outdated plugins, theme vulnerabilities, and security misconfigurations. Free WordPress security scanner — protect your site today.",
  openGraph: {
    title: "Free WordPress Security Scanner — Check Your Site for Risks",
    description:
      "Scan your WordPress site for outdated plugins and security risks. Free WordPress security scanner.",
  },
  keywords: [
    "WordPress security scanner",
    "WordPress vulnerability scanner",
    "WordPress security check",
    "check WordPress security",
    "WordPress plugin vulnerabilities",
    "free WordPress scanner",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

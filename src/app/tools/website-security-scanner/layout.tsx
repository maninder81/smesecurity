import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Website Security Scanner — Check Your Site for Vulnerabilities",
  description:
    "Scan your website for security vulnerabilities, misconfigurations, and exposure risks in seconds. Free website security scanner for small businesses.",
  openGraph: {
    title: "Free Website Security Scanner — Check Your Site for Vulnerabilities",
    description:
      "Scan your website for security vulnerabilities and misconfigurations. Free tool for small businesses — no sign-up required.",
  },
  keywords: [
    "website security scanner",
    "free website security check",
    "website vulnerability scanner",
    "website security test",
    "website security checker",
    "check website security",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

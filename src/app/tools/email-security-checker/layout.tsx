import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Email Security Checker — Test SPF, DKIM & DMARC",
  description:
    "Instantly check if your domain is protected against email spoofing and phishing attacks. Test SPF, DKIM, and DMARC records for free — no sign-up required.",
  openGraph: {
    title: "Free Email Security Checker — Test SPF, DKIM & DMARC",
    description:
      "Check if your domain is protected against email spoofing and phishing. Instantly test SPF, DKIM and DMARC records — free, no sign-up required.",
  },
  keywords: [
    "email security checker",
    "SPF DKIM DMARC test",
    "email spoofing test",
    "email security tool",
    "free email security checker",
    "check email security",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

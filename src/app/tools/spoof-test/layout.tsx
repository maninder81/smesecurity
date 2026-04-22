import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Email Spoofing Test — Can Hackers Send Emails as Your Domain?",
  description:
    "Test whether your domain can be spoofed by attackers to send fake emails as your business. Free email spoofing test — check your SPF, DKIM, and DMARC protection.",
  openGraph: {
    title: "Free Email Spoofing Test — Can Hackers Send Emails as Your Domain?",
    description:
      "Check if attackers can spoof your domain to send phishing emails. Free tool that tests your email authentication defences.",
  },
  keywords: [
    "email spoofing test",
    "email spoof checker",
    "can my domain be spoofed",
    "domain spoofing test",
    "email impersonation check",
    "free spoof test",
    "email authentication test",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

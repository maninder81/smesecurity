import { Metadata } from "next";

export const metadata: Metadata = {
  title: "SSL Certificate Checker — Is Your Website's SSL Valid? (Free)",
  description:
    "Check your website's SSL/TLS certificate for expiry, configuration issues, and security weaknesses. Free SSL certificate checker — protect your customers' data.",
  openGraph: {
    title: "SSL Certificate Checker — Is Your Website's SSL Valid?",
    description:
      "Check your SSL/TLS certificate for expiry and misconfigurations. Free SSL checker for business websites.",
  },
  keywords: [
    "SSL certificate checker",
    "SSL checker",
    "check SSL certificate",
    "TLS certificate check",
    "website SSL check",
    "free SSL monitor",
    "SSL expiry checker",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

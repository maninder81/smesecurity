import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Domain Intelligence Checker — Domain Reputation & Risk Score",
  description:
    "Check your domain's reputation, risk score, and threat intelligence data. Free domain intelligence tool for businesses — understand how your domain looks to security systems.",
  openGraph: {
    title: "Free Domain Intelligence Checker — Domain Reputation & Risk Score",
    description:
      "Check your domain's reputation and risk score. Free domain intelligence tool — see how your domain looks to security systems.",
  },
  keywords: [
    "domain intelligence",
    "domain reputation checker",
    "domain risk score",
    "check domain reputation",
    "domain threat intelligence",
    "free domain checker",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free DNS Health Check Tool — Test Your Domain's DNS Configuration",
  description:
    "Instantly check your domain's DNS health for misconfigurations, missing records, and security gaps. Free DNS health checker for businesses — no sign-up required.",
  openGraph: {
    title: "Free DNS Health Check Tool",
    description:
      "Check your domain's DNS health for misconfigurations and security gaps. Free tool — no sign-up required.",
  },
  keywords: [
    "DNS health check",
    "DNS checker",
    "domain DNS test",
    "DNS configuration check",
    "free DNS health checker",
    "DNS security check",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

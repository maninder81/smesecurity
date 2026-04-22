import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact SME Security — Get a Free Cyber Health Check",
  description:
    "Get in touch with our cybersecurity experts. Book a free cyber health check for your business, ask about our services, or request a quote — we respond within 1 business day.",
  openGraph: {
    title: "Contact SME Security — Get a Free Cyber Health Check",
    description:
      "Get in touch with our cybersecurity experts. Book a free cyber health check — we respond within 1 business day.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free API Security Checker — Test Your API Endpoint for Vulnerabilities",
  description:
    "Test your API endpoint for common security misconfigurations, exposed data, and authentication weaknesses. Free API security checker — no sign-up required.",
  openGraph: {
    title: "Free API Security Checker — Test Your API for Vulnerabilities",
    description:
      "Test your API for security misconfigurations and authentication weaknesses. Free API security checker.",
  },
  keywords: [
    "API security checker",
    "API security test",
    "check API security",
    "API vulnerability scanner",
    "free API checker",
    "REST API security test",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

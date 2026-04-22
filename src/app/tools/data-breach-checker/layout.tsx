import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Breach Checker — Was My Email or Business Hacked? (Free)",
  description:
    "Check if your email address or business domain has been exposed in a data breach. Free data breach checker powered by real threat intelligence — no sign-up needed.",
  openGraph: {
    title: "Data Breach Checker — Was My Email or Business Hacked?",
    description:
      "Check if your email or business domain has been exposed in a data breach. Free tool powered by real threat intelligence.",
  },
  keywords: [
    "data breach checker",
    "check if email was hacked",
    "email breach check",
    "have i been hacked",
    "business data breach check",
    "free breach checker",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Phishing Awareness Quiz — Can You Spot a Phishing Email?",
  description:
    "Test your team's ability to spot phishing emails with our free phishing awareness quiz. Shareable results and training tips included. Great for SME staff training.",
  openGraph: {
    title: "Free Phishing Awareness Quiz — Can You Spot a Phishing Email?",
    description:
      "Test your team's ability to spot phishing emails. Free quiz with results and training tips — great for staff awareness training.",
  },
  keywords: [
    "phishing quiz",
    "phishing awareness quiz",
    "can you spot a phishing email",
    "phishing test",
    "phishing awareness training",
    "free phishing quiz",
    "cybersecurity awareness quiz",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

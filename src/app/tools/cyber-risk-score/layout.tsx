import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Business Cyber Risk Assessment — What's Your Risk Score?",
  description:
    "Get your free business cyber risk score in minutes. Answer 20 questions to understand your exposure across email, access, backups, and more. No sign-up needed.",
  openGraph: {
    title: "Free Business Cyber Risk Assessment — What's Your Risk Score?",
    description:
      "Get your free cyber risk score in minutes. Understand your business's exposure across email, access controls, backups, and more.",
  },
  keywords: [
    "cyber risk assessment",
    "business cyber risk score",
    "free cyber risk assessment",
    "cybersecurity risk score",
    "SME cyber risk",
    "business cybersecurity assessment",
    "cyber risk calculator",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

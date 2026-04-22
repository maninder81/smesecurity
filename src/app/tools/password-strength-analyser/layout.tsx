import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Password Strength Checker — How Strong Is My Password? (Free)",
  description:
    "Test the strength of your password instantly. Our free password strength analyser checks for common weaknesses and gives you actionable tips to improve security.",
  openGraph: {
    title: "Password Strength Checker — How Strong Is My Password?",
    description:
      "Test your password strength instantly. Free tool that checks for weaknesses and gives tips to create stronger, safer passwords.",
  },
  keywords: [
    "password strength checker",
    "how strong is my password",
    "password strength analyser",
    "password security test",
    "strong password checker",
    "free password checker",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

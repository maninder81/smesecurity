import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Cloud Exposure Scanner — Find Exposed Cloud Assets & S3 Buckets",
  description:
    "Check your organisation's cloud exposure — discover publicly accessible S3 buckets, open storage, and misconfigured cloud assets. Free cloud security scanner.",
  openGraph: {
    title: "Free Cloud Exposure Scanner — Find Exposed Cloud Assets",
    description:
      "Discover publicly accessible cloud assets and misconfigurations. Free cloud exposure scanner for businesses.",
  },
  keywords: [
    "cloud exposure scanner",
    "S3 bucket checker",
    "cloud security scanner",
    "exposed cloud assets",
    "cloud misconfiguration check",
    "free cloud security tool",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

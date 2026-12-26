import type { Metadata } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PublicChrome } from "@/components/layout/PublicChrome";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const schibsted = Schibsted_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SME Security: defend your small business against AI-assisted attacks",
    template: "%s | SME Security",
  },
  description:
    "The latest AI-assisted cyber threats, what they mean for small and medium businesses, what to do about them, and 14 free security checks.",
  keywords: [
    "AI cyber attacks small business",
    "AI phishing",
    "deepfake voice scam",
    "SME cybersecurity",
    "small business cyber security",
    "cybersecurity for small business",
    "email security checker",
    "website security scanner",
    "cyber risk assessment",
  ],
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://smesecurity.com"
  ),
  openGraph: {
    type: "website",
    locale: "en",
    siteName: "SME Security",
    title: "SME Security: defend your small business against AI-assisted attacks",
    description:
      "The latest AI-assisted cyber threats, what to do about them, and 14 free security checks for small business.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SME Security: defend your small business against AI-assisted attacks",
    description:
      "The latest AI-assisted cyber threats, what to do about them, and 14 free security checks for small business.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SME Security",
  url: "https://smesecurity.com",
  description:
    "Plain-English news, guidance and free security checks that help small and medium businesses deal with AI-assisted cyber attacks.",
  contactPoint: {
    "@type": "ContactPoint",
    email: "hello@smesecurity.com",
    contactType: "customer support",
  },
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body
        className={`${schibsted.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <PublicChrome>
            <Header />
          </PublicChrome>
          <main className="min-h-screen">{children}</main>
          <PublicChrome>
            <Footer />
          </PublicChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}

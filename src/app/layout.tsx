import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PublicChrome } from "@/components/layout/PublicChrome";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SME Security — Cybersecurity Made Simple for SMEs",
    template: "%s | SME Security",
  },
  description:
    "Free cybersecurity tools, threat intelligence, and expert guidance — built for small and medium businesses that don't have a security team.",
  keywords: [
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
    title: "SME Security — Cybersecurity Made Simple for SMEs",
    description:
      "Free cybersecurity tools, threat intelligence, and expert guidance for SMEs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SME Security — Cybersecurity Made Simple for SMEs",
    description:
      "Free cybersecurity tools, threat intelligence, and expert guidance for SMEs.",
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
  logo: "https://smesecurity.com/logo.png",
  description:
    "Free cybersecurity tools, threat intelligence, and expert guidance built for small and medium businesses.",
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
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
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

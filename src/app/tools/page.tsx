import type { Metadata } from "next";
import Link from "next/link";
import {
  Mail,
  Globe,
  KeyRound,
  Fish,
  ShieldAlert,
  BarChart3,
  ArrowRight,
  Shield,
  Lock,
  Code,
  Cloud,
  Search,
  Braces,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Free Cybersecurity Tools",
  description:
    "Professional-grade cybersecurity tools for SMEs. Check email security, scan websites, test passwords, and more — completely free, no sign-up required.",
};

const tools = [
  {
    name: "Email Security Checker",
    description:
      "Check your domain\u2019s SPF, DKIM, and DMARC email security records",
    href: "/tools/email-security-checker",
    icon: Mail,
    colour: "bg-blue/10 text-blue",
  },
  {
    name: "Website Security Scanner",
    description:
      "Scan your website for SSL, security headers, and configuration issues",
    href: "/tools/website-security-scanner",
    icon: Globe,
    colour: "bg-green/10 text-green",
  },
  {
    name: "Password Strength Analyser",
    description:
      "Test how strong your password is with time-to-crack estimates",
    href: "/tools/password-strength-analyser",
    icon: KeyRound,
    colour: "bg-amber/10 text-amber",
  },
  {
    name: "Phishing Quiz",
    description:
      "Can you spot a phishing email? Test your skills with realistic examples",
    href: "/tools/phishing-quiz",
    icon: Fish,
    colour: "bg-red/10 text-red",
  },
  {
    name: "Data Breach Checker",
    description:
      "Check if your email has been exposed in known data breaches",
    href: "/tools/data-breach-checker",
    icon: ShieldAlert,
    colour: "bg-amber/10 text-amber",
  },
  {
    name: "Cyber Risk Score",
    description:
      "Get a personalised cyber risk score and action plan for your business",
    href: "/tools/cyber-risk-score",
    icon: BarChart3,
    colour: "bg-blue/10 text-blue",
  },
  {
    name: "Vulnerability Scanner",
    description:
      "Comprehensive external security assessment: headers, SSL, CORS, cookies, file exposure, open ports, and CVEs",
    href: "/tools/vulnerability-scanner",
    icon: Shield,
    colour: "bg-red/10 text-red",
  },
  {
    name: "DNS Health Checker",
    description:
      "Verify nameservers, MX records, CAA, DNSSEC, SPF, and DMARC configuration",
    href: "/tools/dns-health",
    icon: Globe,
    colour: "bg-blue/10 text-blue",
  },
  {
    name: "SSL Certificate Monitor",
    description:
      "Check certificate validity, expiry countdown, HTTPS redirect, and HSTS configuration",
    href: "/tools/ssl-monitor",
    icon: Lock,
    colour: "bg-green/10 text-green",
  },
  {
    name: "WordPress Scanner",
    description:
      "Detect WordPress and audit for version disclosure, XML-RPC, user enumeration, and plugin exposure",
    href: "/tools/wordpress-scanner",
    icon: Code,
    colour: "bg-blue/10 text-blue",
  },
  {
    name: "Cloud Exposure Scanner",
    description:
      "Find publicly accessible S3, Google Cloud, and Azure Blob storage buckets using common naming patterns",
    href: "/tools/cloud-exposure",
    icon: Cloud,
    colour: "bg-amber/10 text-amber",
  },
  {
    name: "Domain Intelligence",
    description:
      "WHOIS registration, DNS records, subdomain discovery, and email authentication analysis",
    href: "/tools/domain-intel",
    icon: Search,
    colour: "bg-amber/10 text-amber",
  },
  {
    name: "Email Spoofing Tester",
    description:
      "Simulate email spoofing attacks and predict whether spoofed emails would reach recipients",
    href: "/tools/spoof-test",
    icon: Mail,
    colour: "bg-red/10 text-red",
  },
  {
    name: "API Security Checker",
    description:
      "Discover exposed API specs, GraphQL introspection, unauthenticated endpoints, and CORS misconfigurations",
    href: "/tools/api-checker",
    icon: Braces,
    colour: "bg-green/10 text-green",
  },
] as const;

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-5xl">
          Free Cybersecurity Tools
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Professional-grade security checks, completely free. No sign-up
          required.
        </p>
      </div>

      {/* Tools Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Card key={tool.href} className="flex flex-col">
              <CardHeader>
                <div
                  className={`mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg ${tool.colour}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg font-semibold text-navy">
                  {tool.name}
                </CardTitle>
                <CardDescription>{tool.description}</CardDescription>
              </CardHeader>

              <CardContent className="flex-1" />

              <CardFooter>
                <Link href={tool.href} className={cn(buttonVariants(), "w-full bg-blue hover:bg-blue/90")}>
                    Launch Tool
                    <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 rounded-2xl bg-navy px-6 py-12 text-center text-white sm:px-12">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Need more than free tools?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-blue-200">
          Our managed cybersecurity services give SMEs enterprise-grade
          protection without the enterprise price tag.
        </p>
        <Link href="/services" className={cn(buttonVariants({ size: "lg" }), "mt-6 bg-blue hover:bg-blue/90 text-white")}>
            Explore Our Services
            <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

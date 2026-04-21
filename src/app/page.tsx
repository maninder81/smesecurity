import Link from "next/link";
import {
  Mail,
  Globe,
  KeyRound,
  Fish,
  ShieldAlert,
  BarChart3,
  Shield,
  CheckCircle,
  ArrowRight,
  Users,
  AlertTriangle,
  DollarSign,
  TrendingUp,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";
import { cn } from "@/lib/utils";

const tools = [
  {
    name: "Email Security Checker",
    slug: "email-security-checker",
    description:
      "Check your domain for SPF, DKIM, and DMARC misconfigurations that leave you vulnerable to spoofing.",
    icon: Mail,
  },
  {
    name: "Website Security Scanner",
    slug: "website-security-scanner",
    description:
      "Scan your website for SSL issues, security headers, and common vulnerabilities in seconds.",
    icon: Globe,
  },
  {
    name: "Password Strength Analyser",
    slug: "password-strength-analyser",
    description:
      "Test how strong your passwords really are and get recommendations to improve them.",
    icon: KeyRound,
  },
  {
    name: "Phishing Quiz",
    slug: "phishing-quiz",
    description:
      "Train yourself and your team to spot phishing emails with our interactive quiz.",
    icon: Fish,
  },
  {
    name: "Data Breach Checker",
    slug: "data-breach-checker",
    description:
      "Find out if your email or domain has appeared in known data breaches.",
    icon: ShieldAlert,
  },
  {
    name: "Cyber Risk Score",
    slug: "cyber-risk-score",
    description:
      "Get a quick assessment of your organisation's overall cyber risk posture.",
    icon: BarChart3,
  },
];

const stats = [
  {
    value: "43%",
    label: "of cyber attacks target small businesses",
    icon: AlertTriangle,
    colour: "text-amber",
    bgColour: "bg-amber/10",
  },
  {
    value: "46,000",
    label: "average cost of a data breach for SMEs (USD)",
    icon: DollarSign,
    colour: "text-red",
    bgColour: "bg-red/10",
  },
  {
    value: "60%",
    label: "of small businesses close within 6 months of a cyber attack",
    icon: TrendingUp,
    colour: "text-blue",
    bgColour: "bg-blue/10",
  },
];

const tiers = [
  {
    name: "Free Tools",
    price: "Free",
    description: "Self-service security checks for any business.",
    features: [
      "6 free security scanning tools",
      "Instant results and recommendations",
      "No sign-up required",
      "Shareable reports",
    ],
    cta: "Try Free Tools",
    ctaHref: "#tools",
    highlight: false,
  },
  {
    name: "Cyber Health Check",
    price: "990 USD",
    priceNote: "one-off",
    description:
      "A comprehensive security assessment tailored to your organisation.",
    features: [
      "Full infrastructure review",
      "Employee security awareness audit",
      "Policy and compliance gap analysis",
      "Prioritised remediation plan",
      "1-hour consultation call",
    ],
    cta: "Book a Health Check",
    ctaHref: "/contact",
    highlight: true,
  },
  {
    name: "Managed Security",
    price: "From 1,500 USD",
    priceNote: "/mo",
    description:
      "Ongoing protection and monitoring so you can focus on your business.",
    features: [
      "24/7 threat monitoring",
      "Incident response and recovery",
      "Monthly security reporting",
      "Employee training programmes",
      "Dedicated security advisor",
      "Compliance management",
    ],
    cta: "Get in Touch",
    ctaHref: "/contact",
    highlight: false,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-blue)_0%,_transparent_50%)] opacity-15" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue/30 bg-blue/10 px-4 py-1.5 text-sm text-blue">
              <Shield className="h-4 w-4" />
              <span>Enterprise-grade cybersecurity for SMEs</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Cybersecurity Made Simple for{" "}
              <span className="text-blue">SMEs</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-300 sm:text-xl">
              Free tools, threat intelligence, and expert guidance — built for
              businesses that don&apos;t have a security team
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="#tools"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-12 bg-blue px-8 text-base font-semibold text-white hover:bg-blue/90"
                )}
              >
                Try Our Free Tools
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 border-white/20 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
                )}
              >
                Get a Free Cyber Health Check
              </Link>
            </div>
            <div className="mt-10 flex items-center justify-center gap-2 text-sm text-gray-400">
              <Users className="h-4 w-4 text-green" />
              <span>Trusted by 100+ businesses worldwide</span>
            </div>
          </div>
        </div>
      </section>

      {/* Free Tools Preview Section */}
      <section id="tools" className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl lg:text-4xl">
              Free Security Tools
            </h2>
            <p className="mt-4 text-muted-foreground">
              No sign-up required. Run a scan in under 30 seconds and get
              actionable results.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="group"
                >
                  <Card className="h-full transition-all duration-200 hover:ring-2 hover:ring-blue/50 hover:shadow-lg">
                    <CardHeader>
                      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-blue/10 text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-navy">{tool.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {tool.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue opacity-0 transition-opacity group-hover:opacity-100">
                        Run scan
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why SMEs Are Targeted Section */}
      <section className="bg-muted py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl lg:text-4xl">
              Why SMEs Are Targeted
            </h2>
            <p className="mt-4 text-muted-foreground">
              Small and medium businesses are increasingly in the crosshairs of
              cyber criminals. The numbers speak for themselves.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.value} className="text-center">
                  <CardContent className="flex flex-col items-center pt-2">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-full ${stat.bgColour}`}
                    >
                      <Icon className={`h-7 w-7 ${stat.colour}`} />
                    </div>
                    <p
                      className={`mt-4 text-3xl font-bold sm:text-4xl ${stat.colour}`}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl lg:text-4xl">
              Security Solutions for Every Stage
            </h2>
            <p className="mt-4 text-muted-foreground">
              Whether you&apos;re just getting started or need full-service
              protection, we have a plan that fits.
            </p>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {tiers.map((tier) => (
              <Card
                key={tier.name}
                className={`relative flex flex-col ${
                  tier.highlight ? "ring-2 ring-blue shadow-lg" : ""
                }`}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-lg text-navy">
                    {tier.name}
                  </CardTitle>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-navy">
                      {tier.price}
                    </span>
                    {tier.priceNote && (
                      <span className="ml-1 text-sm text-muted-foreground">
                        {tier.priceNote}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {tier.description}
                  </p>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <ul className="flex-1 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm"
                      >
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={tier.ctaHref}
                    className={cn(
                      buttonVariants({
                        variant: tier.highlight ? "default" : "outline",
                        size: "lg",
                      }),
                      "mt-6 w-full",
                      tier.highlight
                        ? "bg-blue text-white hover:bg-blue/90"
                        : ""
                    )}
                  >
                    {tier.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <NewsletterSignup />
    </>
  );
}

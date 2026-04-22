import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Wrench,
  FileSearch,
  ShieldCheck,
  GraduationCap,
  CheckCircle,
  ArrowRight,
  Mail,
  Globe,
  KeyRound,
  Fish,
  ShieldAlert,
  BarChart3,
  ClipboardCheck,
  Phone,
  BookOpen,
  AlertTriangle,
  Users,
  Repeat,
  Siren,
  Scale,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CTABanner } from "@/components/shared/CTABanner";

export const metadata: Metadata = {
  title: "Cybersecurity Services for SMEs — Assessments, Training & Retainers",
  description:
    "Cybersecurity services built for small and medium businesses — penetration testing, cyber risk assessments, staff security awareness training, and managed security retainers. No enterprise price tag.",
};

const freeTools = [
  { name: "Email Security Checker", icon: Mail },
  { name: "Website Security Scanner", icon: Globe },
  { name: "Password Strength Analyser", icon: KeyRound },
  { name: "Phishing Quiz", icon: Fish },
  { name: "Data Breach Checker", icon: ShieldAlert },
  { name: "Cyber Risk Score", icon: BarChart3 },
];

const healthCheckFeatures = [
  "Comprehensive external security assessment",
  "DNS, SSL, and email authentication review",
  "Branded PDF report with findings and risk ratings",
  "Prioritised remediation roadmap",
  "30-minute debrief call with a security consultant",
];

const retainerFeatures = [
  {
    text: "Quarterly vulnerability assessments",
    icon: Repeat,
  },
  {
    text: "Monthly threat briefings tailored to your industry",
    icon: AlertTriangle,
  },
  {
    text: "Phishing simulation campaigns for staff",
    icon: Fish,
  },
  {
    text: "Incident response on-call",
    icon: Siren,
  },
  {
    text: "Regulatory compliance advisory (NIST, ISO 27001, Essential Eight)",
    icon: Scale,
  },
];

const trainingFeatures = [
  "Cyber awareness training for all staff levels",
  "AI literacy and cyber hygiene combined workshops",
  "Custom programmes for specific industries (healthcare, legal, finance)",
  "Hands-on phishing simulation exercises",
  "Post-training assessment and reporting",
];

const tiers = [
  {
    id: "free-tools",
    name: "Free Tools",
    tagline: "Self-Service Security Checks",
    price: "Free",
    priceNote: "No sign-up required",
    description:
      "Run instant security scans on your domain, email, and passwords — completely free. No account needed, no strings attached.",
    icon: Wrench,
    highlight: false,
    cta: "Try Our Free Tools",
    ctaHref: "/tools",
  },
  {
    id: "health-check",
    name: "Cyber Health Check",
    tagline: "Comprehensive Security Assessment",
    price: "990 USD",
    priceNote: "one-time",
    description:
      "A thorough external security assessment of your organisation, delivered as a branded PDF report with clear findings and a prioritised remediation plan.",
    icon: FileSearch,
    highlight: true,
    cta: "Book Your Health Check",
    ctaHref: "/contact",
  },
  {
    id: "retainer",
    name: "SME Security Retainer",
    tagline: "Ongoing Protection & Advisory",
    price: "From 1,500 USD",
    priceNote: "/month",
    description:
      "Continuous security monitoring, regular assessments, and on-call incident response — so you can focus on running your business.",
    icon: ShieldCheck,
    highlight: false,
    cta: "Request a Proposal",
    ctaHref: "/contact",
  },
  {
    id: "training",
    name: "Training & Awareness",
    tagline: "Upskill Your Team",
    price: "From 2,500 USD",
    priceNote: "per workshop",
    description:
      "Interactive workshops that teach your staff to recognise threats, handle data responsibly, and build a security-first culture.",
    icon: GraduationCap,
    highlight: false,
    cta: "Enquire About Training",
    ctaHref: "/contact",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-blue)_0%,_transparent_50%)] opacity-15" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue/30 bg-blue/10 px-4 py-1.5 text-sm text-blue">
              <Shield className="h-4 w-4" />
              <span>Services for every stage of security maturity</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Cybersecurity Services for{" "}
              <span className="text-blue">SMEs</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-300">
              From free self-service tools to fully managed security retainers
              — we meet you where you are and help you get where you need to be.
            </p>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {/* Tier 1: Free Tools */}
            <Card id={tiers[0].id}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue/10 text-blue">
                    <Wrench className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue">
                      {tiers[0].tagline}
                    </p>
                    <CardTitle className="text-xl text-navy">
                      {tiers[0].name}
                    </CardTitle>
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-navy">
                    {tiers[0].price}
                  </span>
                  <span className="ml-2 text-sm text-muted-foreground">
                    {tiers[0].priceNote}
                  </span>
                </div>
                <CardDescription className="mt-2">
                  {tiers[0].description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {freeTools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <div
                        key={tool.name}
                        className="flex items-center gap-2 rounded-lg border border-border/50 bg-muted/50 px-3 py-2.5 text-sm"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-blue" />
                        <span>{tool.name}</span>
                      </div>
                    );
                  })}
                </div>
                <Link href={tiers[0].ctaHref} className={cn(buttonVariants(), "mt-6 bg-blue text-white hover:bg-blue/90")}>
                    {tiers[0].cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            {/* Tier 2: Cyber Health Check */}
            <Card
              id={tiers[1].id}
              className="ring-2 ring-blue shadow-lg relative"
            >
              <div className="absolute -top-3 left-6 rounded-full bg-blue px-4 py-1 text-xs font-semibold text-white">
                Most Popular
              </div>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue/10 text-blue">
                    <FileSearch className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue">
                      {tiers[1].tagline}
                    </p>
                    <CardTitle className="text-xl text-navy">
                      {tiers[1].name}
                    </CardTitle>
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-navy">
                    {tiers[1].price}
                  </span>
                  <span className="ml-2 text-sm text-muted-foreground">
                    {tiers[1].priceNote}
                  </span>
                </div>
                <CardDescription className="mt-2">
                  {tiers[1].description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {healthCheckFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm"
                    >
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href={tiers[1].ctaHref} className={cn(buttonVariants(), "mt-6 bg-blue text-white hover:bg-blue/90")}>
                    {tiers[1].cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            {/* Tier 3: SME Security Retainer */}
            <Card id={tiers[2].id}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue/10 text-blue">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue">
                      {tiers[2].tagline}
                    </p>
                    <CardTitle className="text-xl text-navy">
                      {tiers[2].name}
                    </CardTitle>
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-navy">
                    {tiers[2].price}
                  </span>
                  <span className="ml-2 text-sm text-muted-foreground">
                    {tiers[2].priceNote}
                  </span>
                </div>
                <CardDescription className="mt-2">
                  {tiers[2].description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {retainerFeatures.map((feature) => {
                    const Icon = feature.icon;
                    return (
                      <li
                        key={feature.text}
                        className="flex items-start gap-2 text-sm"
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                        <span>{feature.text}</span>
                      </li>
                    );
                  })}
                </ul>
                <Link href={tiers[2].ctaHref} className={cn(buttonVariants({ variant: "outline" }), "mt-6")}>
                    {tiers[2].cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            {/* Tier 4: Training & Awareness */}
            <Card id={tiers[3].id}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue/10 text-blue">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue">
                      {tiers[3].tagline}
                    </p>
                    <CardTitle className="text-xl text-navy">
                      {tiers[3].name}
                    </CardTitle>
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-navy">
                    {tiers[3].price}
                  </span>
                  <span className="ml-2 text-sm text-muted-foreground">
                    {tiers[3].priceNote}
                  </span>
                </div>
                <CardDescription className="mt-2">
                  {tiers[3].description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {trainingFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm"
                    >
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href={tiers[3].ctaHref} className={cn(buttonVariants({ variant: "outline" }), "mt-6")}>
                    {tiers[3].cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Not Sure Which Service Is Right for You?"
        description="Get in touch and we'll help you find the right level of protection for your business."
        buttonText="Talk to Us"
        buttonHref="/contact"
        variant="navy"
      />
    </>
  );
}

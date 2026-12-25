import { Suspense } from "react";
import Link from "next/link";
import {
  Shield,
  CheckCircle,
  Globe,
  BarChart3,
  FileText,
  AlertTriangle,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button-variants";
import { GrcAuthForm } from "@/components/grc/GrcAuthForm";

export const metadata = {
  title: "TrustGRC — Compliance Made Simple | SME Security",
  description:
    "A simplified Governance, Risk & Compliance tool for small businesses. Track compliance with NIST, Essential Eight, GDPR, and more — no dedicated security team required.",
};

const features = [
  {
    icon: Globe,
    title: "Region-Aware Frameworks",
    description:
      "Select your country and get tailored compliance frameworks. Australia sees Essential Eight, the US sees NIST CSF, the UK sees Cyber Essentials.",
  },
  {
    icon: CheckCircle,
    title: "Control Tracking",
    description:
      "Track your implementation progress across every security control. See exactly where you stand and what to do next.",
  },
  {
    icon: BarChart3,
    title: "Compliance Dashboard",
    description:
      "One dashboard to see your compliance score across all frameworks. Identify gaps and prioritise your efforts.",
  },
  {
    icon: FileText,
    title: "Evidence Management",
    description:
      "Upload and link evidence documents to controls. Be audit-ready with organised proof of your security posture.",
  },
  {
    icon: AlertTriangle,
    title: "Risk Register",
    description:
      "Identify, score, and track business risks with an interactive 5\u00d75 risk matrix. Link risks to controls for full traceability.",
  },
  {
    icon: Shield,
    title: "Free Tier — Genuinely Useful",
    description:
      "Start with CIS Controls and up to 20 tracked controls at no cost. Upgrade when you need more frameworks or team access.",
  },
];

export default function GrcLandingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-blue/10 px-3 py-1 text-sm font-medium text-blue mb-4">
            <Shield className="h-4 w-4" />
            TrustGRC by SME Security
          </div>
          <h1 className="text-3xl font-bold text-navy sm:text-4xl lg:text-5xl">
            Compliance Made Simple for{" "}
            <span className="text-blue">Small Businesses</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Stop wrestling with enterprise GRC tools that cost 10,000 USD a year
            and need a dedicated team to run. TrustGRC gives you the frameworks,
            controls, and tracking you need — in plain English, at SME prices.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#get-started"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-blue hover:bg-blue/90"
              )}
            >
              Get Started Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              View Pricing
            </Link>
          </div>
        </div>

        {/* Auth Form */}
        <div id="get-started">
          <Suspense
            fallback={
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue" />
              </div>
            }
          >
            <GrcAuthForm />
          </Suspense>
        </div>
      </div>

      {/* Features Grid */}
      <section className="mt-24">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">
            Everything You Need to Manage Compliance
          </h2>
          <p className="mt-2 text-muted-foreground">
            Built for businesses that don&apos;t have a Chief Information
            Security Officer on staff.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <div className="mb-3 inline-flex rounded-lg bg-blue/10 p-2.5">
                <feature.icon className="h-5 w-5 text-blue" />
              </div>
              <h3 className="text-base font-semibold text-navy">
                {feature.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-24 rounded-2xl bg-navy p-10 text-center text-white">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Ready to take control of your compliance?
        </h2>
        <p className="mt-2 text-lg opacity-90">
          Start for free. No credit card required. Upgrade anytime.
        </p>
        <Link
          href="#get-started"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-6 bg-blue hover:bg-blue/90"
          )}
        >
          Start Free
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  ShieldCheck,
  Lightbulb,
  Handshake,
  ArrowRight,
  Building2,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CTABanner } from "@/components/shared/CTABanner";

export const metadata: Metadata = {
  title: "About SME Security — Cybersecurity Experts for Small Business",
  description:
    "SME Security is a cybersecurity company dedicated to democratising security for small and medium businesses worldwide. Expert guidance, free tools, and real protection without the enterprise price tag.",
};

const values = [
  {
    name: "Trust",
    description:
      "We earn trust through transparency, honest advice, and never upselling services you don't need. Your security is our priority — not our bottom line.",
    icon: Handshake,
  },
  {
    name: "Simplicity",
    description:
      "Cybersecurity doesn't have to be complicated. We translate complex threats into plain language and give you clear, actionable steps to protect your business.",
    icon: Lightbulb,
  },
  {
    name: "Proactive Protection",
    description:
      "We believe in preventing incidents, not just responding to them. Our approach helps you stay ahead of threats before they become costly breaches.",
    icon: ShieldCheck,
  },
];

const partners = [
  {
    name: "Cybin.ai",
    description:
      "Enterprise-grade threat intelligence and security research, powering the data behind our tools and assessments.",
    icon: Shield,
  },
  {
    name: "Empower Academy",
    description:
      "Specialist training and education expertise, helping us deliver engaging and effective cyber awareness programmes.",
    icon: Users,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-blue)_0%,_transparent_50%)] opacity-15" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              About <span className="text-blue">SME Security</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-300">
              We are on a mission to democratise cybersecurity for small and
              medium businesses worldwide — because every organisation deserves
              protection, regardless of size or budget.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">
              Our Mission
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                SMEs are the backbone of the global economy, yet most lack
                the resources, expertise, or budget for enterprise-grade
                cybersecurity. We started SME Security to change that.
              </p>
              <p>
                We provide free tools that give business owners instant
                visibility into their security posture, professional services
                that deliver real protection without the enterprise price tag,
                and training that turns your team into your strongest defence.
              </p>
              <p>
                Whether you are a sole trader checking your email security or a
                growing company of 200 preparing for a compliance audit,
                we have a solution that fits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-muted py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">
              Our Team
            </h2>
            <Card className="mt-8">
              <CardContent className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-blue/10 text-blue">
                  <Users className="h-10 w-10" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-navy">
                    Founder & Principal Consultant
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Bio coming soon. Our founder brings extensive experience in
                    cybersecurity consulting, threat intelligence, and helping
                    businesses navigate the evolving threat landscape.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Backed By */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">
              Backed By Industry Expertise
            </h2>
            <p className="mt-4 text-muted-foreground">
              SME Security is supported by organisations that bring
              enterprise-grade capability to the SME market.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {partners.map((partner) => {
                const Icon = partner.icon;
                return (
                  <Card key={partner.name}>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue/10 text-blue">
                          <Icon className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-navy">
                          {partner.name}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {partner.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section className="bg-muted py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:text-left">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Building2 className="h-4 w-4 text-blue" />
              <span className="font-medium text-navy">Serving SMEs worldwide</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">
              Our Values
            </h2>
            <p className="mt-4 text-muted-foreground">
              Everything we do is guided by three core principles.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <Card key={value.name} className="text-center">
                    <CardContent className="flex flex-col items-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue/10 text-blue">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-navy">
                        {value.name}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner
        title="Ready to Secure Your Business?"
        description="Get in touch to find out how we can help protect your organisation."
        buttonText="Contact Us"
        buttonHref="/contact"
        variant="navy"
      />
    </>
  );
}

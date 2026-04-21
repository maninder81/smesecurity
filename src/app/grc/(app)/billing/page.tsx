"use client";

import { useState } from "react";
import { Check, Zap, Shield, Star, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { usePlan } from "@/lib/grc/use-plan";
import { setOrg, getOrg } from "@/lib/grc/demo-store";
import type { PlanTier } from "@/lib/grc/types";
import { cn } from "@/lib/utils";

interface PlanFeature {
  text: string;
  included: boolean;
}

interface PlanDef {
  id: PlanTier;
  name: string;
  price: string;
  priceNote: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  colour: string;
  features: PlanFeature[];
  cta: string;
  popular?: boolean;
}

const PLANS: PlanDef[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    priceNote: "forever",
    description: "Get started with essential compliance tooling for small teams.",
    icon: Shield,
    colour: "text-muted-foreground",
    cta: "Current Plan",
    features: [
      { text: "1 compliance framework", included: true },
      { text: "Up to 50 controls", included: true },
      { text: "Risk register (up to 10 risks)", included: true },
      { text: "Task management", included: true },
      { text: "Domain security checks", included: true },
      { text: "Policy templates (3)", included: true },
      { text: "CSV exports", included: true },
      { text: "Multiple frameworks", included: false },
      { text: "AI control guidance", included: false },
      { text: "PDF reports", included: false },
      { text: "Vendor risk module", included: false },
      { text: "Incident log", included: false },
      { text: "Audit trail", included: false },
    ],
  },
  {
    id: "starter",
    name: "Starter",
    price: "$29",
    priceNote: "per month",
    description: "Everything you need for multi-framework compliance with team collaboration.",
    icon: Zap,
    colour: "text-blue",
    cta: "Upgrade to Starter",
    popular: true,
    features: [
      { text: "Up to 5 frameworks", included: true },
      { text: "Unlimited controls", included: true },
      { text: "Unlimited risks", included: true },
      { text: "Task management", included: true },
      { text: "Domain security checks", included: true },
      { text: "All policy templates", included: true },
      { text: "CSV + PDF exports", included: true },
      { text: "AI control guidance (100 req/mo)", included: true },
      { text: "Vendor risk module", included: true },
      { text: "Incident log", included: true },
      { text: "Audit trail", included: true },
      { text: "Up to 3 team members", included: true },
      { text: "Control crosswalk explorer", included: true },
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: "$79",
    priceNote: "per month",
    description: "Full-featured compliance platform with unlimited team members and priority support.",
    icon: Star,
    colour: "text-amber",
    cta: "Upgrade to Professional",
    features: [
      { text: "Unlimited frameworks", included: true },
      { text: "Unlimited controls", included: true },
      { text: "Unlimited risks", included: true },
      { text: "All Starter features", included: true },
      { text: "AI control guidance (unlimited)", included: true },
      { text: "Unlimited team members", included: true },
      { text: "Executive + Board PDF reports", included: true },
      { text: "Full audit PDF report", included: true },
      { text: "Supabase cloud sync", included: true },
      { text: "Custom framework mapping", included: true },
      { text: "Priority support (email + chat)", included: true },
      { text: "SOC 2 evidence packs", included: true },
      { text: "Custom branding on reports", included: true },
    ],
  },
];

export default function BillingPage() {
  const { isLoading, isDemo, org } = useGrcAuth();
  const { plan } = usePlan();
  const [switching, setSwitching] = useState<PlanTier | null>(null);

  if (isLoading) return null;

  function handleSwitch(newPlan: PlanTier) {
    if (!org || newPlan === plan) return;
    setSwitching(newPlan);
    // In demo mode: just update the org plan locally
    setTimeout(() => {
      const current = getOrg();
      if (current) {
        setOrg({ ...current, plan: newPlan, updated_at: new Date().toISOString() });
        window.location.reload();
      }
      setSwitching(null);
    }, 800);
  }

  return (
    <div>
      {isDemo && <DemoBanner />}
      <GrcPageHeader
        title="Billing & Plan"
        description="Manage your subscription. Upgrade anytime to unlock more frameworks, AI features, and team collaboration."
      />

      {isDemo && (
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-blue/30 bg-blue/5 p-4">
          <Info className="h-4 w-4 text-blue mt-0.5 shrink-0" />
          <p className="text-sm text-muted-foreground">
            You&apos;re in demo mode. Plan changes here update your local session only — no real charges are made. Connect Supabase for real billing via Stripe.
          </p>
        </div>
      )}

      {/* Current plan banner */}
      <div className="mb-6 rounded-lg border bg-card p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Current Plan</p>
          <p className="text-lg font-bold text-navy capitalize">{plan}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">{org?.name}</p>
          <p className="text-xs text-muted-foreground capitalize">{org?.industry?.replace(/_/g, " ")}</p>
        </div>
      </div>

      {/* Plan cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {PLANS.map((p) => {
          const Icon = p.icon;
          const isCurrent = plan === p.id;
          const isLoading = switching === p.id;
          return (
            <Card
              key={p.id}
              className={cn(
                "relative flex flex-col transition-shadow",
                p.popular && "border-blue shadow-md",
                isCurrent && "border-green/50"
              )}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-blue px-3 py-0.5 text-xs font-semibold text-white">Most Popular</span>
                </div>
              )}
              {isCurrent && (
                <div className="absolute -top-3 right-4">
                  <span className="rounded-full bg-green/80 px-3 py-0.5 text-xs font-semibold text-white">Active</span>
                </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-2 mb-1">
                  <Icon className={cn("h-5 w-5", p.colour)} />
                  <CardTitle className="text-base">{p.name}</CardTitle>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-navy">{p.price}</span>
                  <span className="text-sm text-muted-foreground">/{p.priceNote}</span>
                </div>
                <CardDescription>{p.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col flex-1 gap-4">
                <ul className="space-y-2 flex-1">
                  {p.features.map((f) => (
                    <li key={f.text} className="flex items-start gap-2 text-sm">
                      <Check className={cn("h-4 w-4 mt-0.5 shrink-0", f.included ? "text-green" : "text-muted-foreground/30")} />
                      <span className={f.included ? "text-navy" : "text-muted-foreground/50 line-through"}>{f.text}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleSwitch(p.id)}
                  disabled={isCurrent || isLoading !== false}
                  className={cn(
                    "w-full",
                    isCurrent ? "bg-green/10 text-green border border-green/30 hover:bg-green/10 cursor-default"
                      : p.popular ? "bg-blue hover:bg-blue/90"
                      : "bg-navy hover:bg-navy/90"
                  )}
                >
                  {isLoading ? "Switching…" : isCurrent ? "Current Plan" : p.cta}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        Need a custom plan for your organisation? <a href="mailto:hello@smesecurity.com.au" className="text-blue hover:underline">Contact us</a>.
      </p>
    </div>
  );
}

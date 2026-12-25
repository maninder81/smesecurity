"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Shield,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Globe,
  Building2,
  Users,
  Loader2,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  OnboardingState,
  IndustryType,
  EmployeeRange,
  FrameworkRecommendation,
  Region,
} from "@/lib/grc/types";
import { COUNTRIES, getRegion, getRecommendations } from "@/lib/grc/regions";
import { ALL_FRAMEWORKS } from "@/lib/grc/frameworks";
import {
  setOrg,
  activateFramework,
  addTeamMember,
  getDemoUser,
  setScfInterests,
} from "@/lib/grc/demo-store";

// ── Helpers ────────────────────────────────────────────────────────

const INDUSTRIES: { value: IndustryType; label: string }[] = [
  { value: "technology", label: "Technology / Software" },
  { value: "professional_services", label: "Professional Services" },
  { value: "finance", label: "Finance / Banking" },
  { value: "healthcare", label: "Healthcare" },
  { value: "retail", label: "Retail / E-Commerce" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "education", label: "Education" },
  { value: "legal", label: "Legal" },
  { value: "hospitality", label: "Hospitality / Tourism" },
  { value: "construction", label: "Construction" },
  { value: "government", label: "Government" },
  { value: "other", label: "Other" },
];

const EMPLOYEE_RANGES: { value: EmployeeRange; label: string }[] = [
  { value: "1-5", label: "1–5 employees" },
  { value: "6-20", label: "6–20 employees" },
  { value: "21-50", label: "21–50 employees" },
  { value: "51-200", label: "51–200 employees" },
  { value: "200+", label: "200+ employees" },
];

// Map ISO country code → SCF geo bucket
const COUNTRY_TO_SCF_GEO: Record<string, string> = {
  AU: "APAC", NZ: "APAC", SG: "APAC", MY: "APAC", IN: "APAC",
  JP: "APAC", KR: "APAC", PH: "APAC", ID: "APAC", TH: "APAC",
  US: "US",
  CA: "Americas", MX: "Americas", BR: "Americas", AR: "Americas",
  GB: "EMEA", DE: "EMEA", FR: "EMEA", NL: "EMEA", IE: "EMEA",
  ES: "EMEA", IT: "EMEA", BE: "EMEA", AT: "EMEA", SE: "EMEA",
  DK: "EMEA", FI: "EMEA", NO: "EMEA", PL: "EMEA", PT: "EMEA",
  CZ: "EMEA", RO: "EMEA", HU: "EMEA", GR: "EMEA", BG: "EMEA",
  HR: "EMEA", SK: "EMEA", SI: "EMEA", LT: "EMEA", LV: "EMEA",
  EE: "EMEA", CY: "EMEA", LU: "EMEA", MT: "EMEA",
  AE: "EMEA", SA: "EMEA", ZA: "EMEA",
};

const CATEGORY_LABELS: Record<string, string> = {
  best_practice: "Best Practice",
  regulatory: "Regulatory",
  certification: "Certification",
  insurance: "Insurance",
  other: "Other",
};
const CATEGORY_COLOURS: Record<string, string> = {
  best_practice: "bg-blue/10 text-blue",
  regulatory: "bg-amber/10 text-amber-700",
  certification: "bg-green/10 text-green-700",
  insurance: "bg-purple-100 text-purple-700",
  other: "bg-muted text-muted-foreground",
};

// Minimal type for SCF source list item from API
interface ScfSourceItem {
  idx: number;
  slug: string;
  name: string;
  short_source: string;
  geo: string;
  region: string;
  flag: string;
  category: string;
  control_count: number;
  has_strm: boolean;
}

const TOTAL_STEPS = 6;

export function OnboardingWizard() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // SCF sources state
  const [scfSources, setScfSources] = useState<ScfSourceItem[]>([]);
  const [scfLoading, setScfLoading] = useState(false);
  const [showAllScf, setShowAllScf] = useState(false);

  const [state, setState] = useState<OnboardingState>({
    step: 0,
    org_name: "",
    industry: "other",
    country: "",
    employee_count: "1-5",
    role: "",
    primary_domain: "",
    selected_frameworks: [],
    selected_scf_sources: [],
    invited_emails: [],
  });

  function update(updates: Partial<OnboardingState>) {
    setState((s) => ({ ...s, ...updates }));
  }

  function next() {
    setState((s) => ({ ...s, step: Math.min(s.step + 1, TOTAL_STEPS) }));
  }

  function prev() {
    setState((s) => ({ ...s, step: Math.max(s.step - 1, 0) }));
  }

  // Fetch SCF sources when reaching step 3
  useEffect(() => {
    if (state.step !== 3 || scfSources.length > 0) return;
    setScfLoading(true);
    fetch("/api/grc/scf/sources")
      .then((r) => r.json())
      .then((data) => {
        setScfSources(data.sources ?? []);
        setScfLoading(false);
      })
      .catch(() => setScfLoading(false));
  }, [state.step, scfSources.length]);

  const region = state.country ? getRegion(state.country) : ("global" as Region);
  const recommendations = state.country
    ? getRecommendations(region, state.industry)
    : [];

  // Build relevant SCF sources for the user's country
  const scfGeo = state.country ? (COUNTRY_TO_SCF_GEO[state.country] ?? null) : null;
  const relevantScfSources = scfSources
    .filter((s) => {
      if (!scfGeo) return false;
      // Include sources from the user's geo, or "General" sources that are regulatory/certification
      return (
        s.geo === scfGeo ||
        (s.geo === "General" && (s.category === "regulatory" || s.category === "certification"))
      );
    })
    .sort((a, b) => {
      // Regulatory first, then by control count descending
      if (a.category === "regulatory" && b.category !== "regulatory") return -1;
      if (b.category === "regulatory" && a.category !== "regulatory") return 1;
      return b.control_count - a.control_count;
    });

  const displayedScfSources = showAllScf
    ? relevantScfSources
    : relevantScfSources.slice(0, 6);

  function toggleFramework(slug: string) {
    setState((s) => ({
      ...s,
      selected_frameworks: s.selected_frameworks.includes(slug)
        ? s.selected_frameworks.filter((f) => f !== slug)
        : [...s.selected_frameworks, slug],
    }));
  }

  function toggleScfSource(idx: number) {
    setState((s) => ({
      ...s,
      selected_scf_sources: s.selected_scf_sources.includes(idx)
        ? s.selected_scf_sources.filter((i) => i !== idx)
        : [...s.selected_scf_sources, idx],
    }));
  }

  async function completeOnboarding() {
    setLoading(true);

    try {
      const orgId = crypto.randomUUID();
      const user = getDemoUser();

      // Create org
      setOrg({
        id: orgId,
        name: state.org_name,
        country: state.country,
        region,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        currency: "USD",
        registration_number: null,
        registration_label: null,
        industry: state.industry,
        employee_count: state.employee_count,
        primary_domain: state.primary_domain || null,
        locale: navigator.language || "en-US",
        plan: "free",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      // Create owner membership
      addTeamMember({
        org_id: orgId,
        user_id: user.id,
        role: "owner",
        name: user.name,
        email: user.email,
        invited_at: new Date().toISOString(),
        accepted_at: new Date().toISOString(),
      });

      // Activate selected core frameworks
      for (const slug of state.selected_frameworks) {
        const fw = ALL_FRAMEWORKS.find((f) => f.slug === slug);
        if (fw) {
          activateFramework(orgId, slug, fw.name);
        }
      }

      // Save SCF source interests (shown in Framework Library)
      if (state.selected_scf_sources.length > 0) {
        setScfInterests(state.selected_scf_sources);
      }

      // Navigate to dashboard
      router.push("/grc/dashboard");
      setTimeout(() => window.location.reload(), 100);
    } catch (err) {
      console.error("Onboarding error:", err);
      setLoading(false);
    }
  }

  const totalSelected =
    state.selected_frameworks.length + state.selected_scf_sources.length;

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-muted-foreground mb-2">
          <span>
            Step {state.step + 1} of {TOTAL_STEPS + 1}
          </span>
          <span>
            {Math.round(((state.step + 1) / (TOTAL_STEPS + 1)) * 100)}%
          </span>
        </div>
        <div className="h-2 rounded-full bg-muted">
          <div
            className="h-2 rounded-full bg-blue transition-all"
            style={{
              width: `${((state.step + 1) / (TOTAL_STEPS + 1)) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Step 0: Welcome */}
      {state.step === 0 && (
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue/10">
            <Sparkles className="h-8 w-8 text-blue" />
          </div>
          <h2 className="text-2xl font-bold text-navy">
            Welcome to TrustGRC
          </h2>
          <p className="mt-2 text-muted-foreground max-w-lg mx-auto">
            We&apos;ll help you set up your compliance dashboard in under
            5 minutes. You&apos;ll choose which security frameworks apply to
            your business, and we&apos;ll create a personalised action plan.
          </p>
          <Button
            onClick={next}
            className="mt-8 bg-blue hover:bg-blue/90"
            size="lg"
          >
            Let&apos;s Get Started
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Step 1: Organisation Details */}
      {state.step === 1 && (
        <Card>
          <CardContent className="p-6 space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="h-5 w-5 text-blue" />
              <h2 className="text-xl font-bold text-navy">
                About Your Business
              </h2>
            </div>

            <div className="space-y-2">
              <Label htmlFor="org_name">Business Name *</Label>
              <Input
                id="org_name"
                value={state.org_name}
                onChange={(e) => update({ org_name: e.target.value })}
                placeholder="Acme Pty Ltd"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="industry">Industry *</Label>
              <select
                id="industry"
                value={state.industry}
                onChange={(e) =>
                  update({ industry: e.target.value as IndustryType })
                }
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind.value} value={ind.value}>
                    {ind.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="employees">Number of Employees *</Label>
              <select
                id="employees"
                value={state.employee_count}
                onChange={(e) =>
                  update({ employee_count: e.target.value as EmployeeRange })
                }
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {EMPLOYEE_RANGES.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="domain">
                Primary Domain{" "}
                <span className="text-muted-foreground">(optional)</span>
              </Label>
              <Input
                id="domain"
                value={state.primary_domain}
                onChange={(e) => update({ primary_domain: e.target.value })}
                placeholder="example.com"
              />
              <p className="text-xs text-muted-foreground">
                Used for automated security checks (email, website)
              </p>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={prev}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button
                onClick={next}
                disabled={!state.org_name}
                className="bg-blue hover:bg-blue/90"
              >
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Country Selection */}
      {state.step === 2 && (
        <Card>
          <CardContent className="p-6 space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <Globe className="h-5 w-5 text-blue" />
              <h2 className="text-xl font-bold text-navy">
                Where Is Your Business Based?
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              This determines which compliance frameworks we recommend.
              Different countries have different regulatory requirements.
            </p>

            <div className="space-y-2">
              <Label htmlFor="country">Country *</Label>
              <select
                id="country"
                value={state.country}
                onChange={(e) => update({ country: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">Select your country...</option>
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={prev}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button
                onClick={next}
                disabled={!state.country}
                className="bg-blue hover:bg-blue/90"
              >
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Framework Selection (Core + SCF Discovery) */}
      {state.step === 3 && (
        <div className="space-y-6">
          {/* Core Frameworks Card */}
          <Card>
            <CardContent className="p-6 space-y-5">
              <div className="flex items-center gap-3 mb-2">
                <Shield className="h-5 w-5 text-blue" />
                <h2 className="text-xl font-bold text-navy">
                  Core Compliance Frameworks
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">
                Select the frameworks you want to track with full control
                checklists and evidence management. We&apos;ve highlighted
                the most relevant for your location and industry.
              </p>

              <div className="space-y-3">
                {ALL_FRAMEWORKS.map((fw) => {
                  const rec = recommendations.find((r) => r.slug === fw.slug);
                  const isSelected = state.selected_frameworks.includes(fw.slug);
                  const isAvailable =
                    fw.region === "global" ||
                    fw.region === region ||
                    fw.regions_applicable.includes(region);

                  if (!isAvailable) return null;

                  return (
                    <button
                      key={fw.slug}
                      type="button"
                      onClick={() => toggleFramework(fw.slug)}
                      className={cn(
                        "w-full rounded-lg border-2 p-4 text-left transition-all",
                        isSelected
                          ? "border-blue bg-blue/5"
                          : "border-border hover:border-blue/30"
                      )}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-navy">
                              {fw.name}
                            </span>
                            {rec?.priority === "essential" && (
                              <span className="rounded-full bg-green/10 px-2 py-0.5 text-xs font-medium text-green">
                                Recommended
                              </span>
                            )}
                            {rec?.priority === "recommended" && (
                              <span className="rounded-full bg-blue/10 px-2 py-0.5 text-xs font-medium text-blue">
                                Suggested
                              </span>
                            )}
                            {fw.region !== "global" && (
                              <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                                {fw.region.toUpperCase()}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {rec?.reason || fw.description}
                          </p>
                        </div>
                        <div
                          className={cn(
                            "ml-3 mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2",
                            isSelected
                              ? "border-blue bg-blue"
                              : "border-muted-foreground/30"
                          )}
                        >
                          {isSelected && (
                            <CheckCircle className="h-4 w-4 text-white" />
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* SCF Discovery Section */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-blue shrink-0" />
                  <div>
                    <h3 className="text-base font-bold text-navy">
                      Discover Regulatory Standards
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Powered by SCF 2025.4 · {scfSources.length > 0 ? `${scfSources.length} sources` : "261 sources"} from around the world
                    </p>
                  </div>
                </div>
                <Link
                  href="/grc/frameworks/marketplace"
                  target="_blank"
                  className="shrink-0 text-xs text-blue hover:underline whitespace-nowrap"
                >
                  Browse all →
                </Link>
              </div>

              {scfGeo ? (
                <>
                  <p className="text-sm text-muted-foreground">
                    Mark regulatory standards you need to comply with. These will
                    be saved to your Framework Library for reference.
                  </p>

                  {scfLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-blue" />
                    </div>
                  ) : relevantScfSources.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-4 text-center">
                      No specific standards found for your region.{" "}
                      <Link href="/grc/frameworks/marketplace" className="text-blue hover:underline">
                        Browse the full library →
                      </Link>
                    </p>
                  ) : (
                    <>
                      <div className="space-y-2">
                        {displayedScfSources.map((src) => {
                          const isSelected = state.selected_scf_sources.includes(src.idx);
                          const catCls = CATEGORY_COLOURS[src.category] ?? CATEGORY_COLOURS.other;
                          const catLabel = CATEGORY_LABELS[src.category] ?? src.category;
                          return (
                            <button
                              key={src.idx}
                              type="button"
                              onClick={() => toggleScfSource(src.idx)}
                              className={cn(
                                "w-full rounded-lg border-2 p-3 text-left transition-all",
                                isSelected
                                  ? "border-blue bg-blue/5"
                                  : "border-border hover:border-blue/30"
                              )}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-start gap-2.5 flex-1 min-w-0">
                                  <span className="text-lg leading-none shrink-0 mt-0.5">
                                    {src.flag}
                                  </span>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                                      <span className="text-sm font-medium text-navy leading-snug">
                                        {src.name}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span
                                        className={`inline-block rounded-full px-1.5 py-0.5 text-xs font-medium ${catCls}`}
                                      >
                                        {catLabel}
                                      </span>
                                      <span className="text-xs text-muted-foreground">
                                        {src.control_count} controls
                                      </span>
                                      {src.has_strm && (
                                        <span className="text-xs bg-green/10 text-green-700 rounded px-1 py-0.5">
                                          STRM
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div
                                  className={cn(
                                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 mt-0.5",
                                    isSelected
                                      ? "border-blue bg-blue"
                                      : "border-muted-foreground/30"
                                  )}
                                >
                                  {isSelected && (
                                    <CheckCircle className="h-4 w-4 text-white" />
                                  )}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {relevantScfSources.length > 6 && (
                        <button
                          type="button"
                          onClick={() => setShowAllScf((v) => !v)}
                          className="text-sm text-blue hover:underline"
                        >
                          {showAllScf
                            ? "Show fewer"
                            : `Show ${relevantScfSources.length - 6} more standards`}
                        </button>
                      )}
                    </>
                  )}
                </>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Select your country in the previous step to see relevant regulatory standards.
                </p>
              )}

              <div className="mt-2 rounded-md bg-muted/40 px-3 py-2">
                <p className="text-xs text-muted-foreground">
                  <strong className="text-navy">About SCF 2025.4</strong> — The Secure Controls Framework maps 1,450+ controls
                  across 261 authoritative sources (laws, regulations, certifications). Published
                  under{" "}
                  <a
                    href="https://securecontrolsframework.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue hover:underline"
                  >
                    CC BY-ND 4.0 by ComplianceForge
                  </a>
                  .
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={prev}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Button
              onClick={next}
              disabled={totalSelected === 0}
              className="bg-blue hover:bg-blue/90"
            >
              Continue
              {totalSelected > 0 && (
                <span className="ml-2 rounded-full bg-white/20 px-1.5 py-0.5 text-xs">
                  {totalSelected}
                </span>
              )}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Invite Team (Optional) */}
      {state.step === 4 && (
        <Card>
          <CardContent className="p-6 space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <Users className="h-5 w-5 text-blue" />
              <h2 className="text-xl font-bold text-navy">
                Invite Your Team
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Compliance is a team effort. Invite colleagues who should have
              access to your GRC dashboard. You can skip this and add people
              later.
            </p>

            <div className="space-y-3">
              {[0, 1, 2].map((idx) => (
                <Input
                  key={idx}
                  type="email"
                  value={state.invited_emails[idx] ?? ""}
                  onChange={(e) => {
                    const emails = [...state.invited_emails];
                    emails[idx] = e.target.value;
                    update({ invited_emails: emails.filter(Boolean) });
                  }}
                  placeholder={`team-member-${idx + 1}@company.com`}
                />
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={prev}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={next}>
                  Skip
                </Button>
                <Button
                  onClick={next}
                  className="bg-blue hover:bg-blue/90"
                >
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 5: Review */}
      {state.step === 5 && (
        <Card>
          <CardContent className="p-6 space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="h-5 w-5 text-green" />
              <h2 className="text-xl font-bold text-navy">Review & Confirm</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Here&apos;s a summary of your setup. You can change all of
              these settings later.
            </p>

            <div className="space-y-4 rounded-lg border p-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase">
                  Business
                </p>
                <p className="text-sm font-medium text-navy">
                  {state.org_name}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">
                    Country
                  </p>
                  <p className="text-sm text-navy">
                    {COUNTRIES.find((c) => c.code === state.country)?.name ??
                      state.country}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">
                    Industry
                  </p>
                  <p className="text-sm text-navy">
                    {INDUSTRIES.find((i) => i.value === state.industry)?.label}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">
                    Employees
                  </p>
                  <p className="text-sm text-navy">{state.employee_count}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">
                    Domain
                  </p>
                  <p className="text-sm text-navy">
                    {state.primary_domain || "Not set"}
                  </p>
                </div>
              </div>

              {/* Core frameworks */}
              {state.selected_frameworks.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase mb-2">
                    Core Frameworks
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {state.selected_frameworks.map((slug) => {
                      const fw = ALL_FRAMEWORKS.find((f) => f.slug === slug);
                      return (
                        <span
                          key={slug}
                          className="rounded-full bg-blue/10 px-3 py-1 text-xs font-medium text-blue"
                        >
                          {fw?.name ?? slug}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SCF frameworks */}
              {state.selected_scf_sources.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase mb-2">
                    Regulatory Standards (SCF Library)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {state.selected_scf_sources.map((idx) => {
                      const src = scfSources.find((s) => s.idx === idx);
                      return (
                        <span
                          key={idx}
                          className="rounded-full bg-amber/10 px-3 py-1 text-xs font-medium text-amber-700"
                        >
                          {src ? `${src.flag} ${src.short_source || src.name}` : `SCF #${idx}`}
                        </span>
                      );
                    })}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Saved to your Framework Library — explore controls at{" "}
                    <Link href="/grc/frameworks/marketplace" className="text-blue hover:underline">
                      Framework Library
                    </Link>
                  </p>
                </div>
              )}

              {state.invited_emails.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">
                    Team Invites
                  </p>
                  <p className="text-sm text-navy">
                    {state.invited_emails.join(", ")}
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={prev}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button
                onClick={completeOnboarding}
                disabled={loading}
                className="bg-blue hover:bg-blue/90"
                size="lg"
              >
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle className="mr-2 h-4 w-4" />
                )}
                Create My Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 6: Complete */}
      {state.step === 6 && (
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green/10">
            <CheckCircle className="h-8 w-8 text-green" />
          </div>
          <h2 className="text-2xl font-bold text-navy">
            You&apos;re All Set!
          </h2>
          <p className="mt-2 text-muted-foreground">
            Your compliance dashboard is ready. Head to the dashboard to start
            tracking your security posture.
          </p>
          <Button
            onClick={() => router.push("/grc/dashboard")}
            className="mt-6 bg-blue hover:bg-blue/90"
            size="lg"
          >
            Go to Dashboard
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}

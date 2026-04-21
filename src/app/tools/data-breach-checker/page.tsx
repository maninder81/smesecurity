"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Info,
  CheckCircle,
  Calendar,
  Users,
  Loader2,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ── Types ────────────────────────────────────────────────────────────────────

interface Breach {
  name: string;
  domain: string;
  breachDate: string;
  addedDate: string;
  pwnCount: number;
  description: string;
  dataClasses: string[];
  isVerified: boolean;
}

interface BreachResult {
  found: boolean;
  count: number;
  breaches: Breach[];
  isDemo: boolean;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatNumber(n: number): string {
  return n.toLocaleString();
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Classify the severity of a breach based on the types of data exposed.
 */
function getBreachSeverity(dataClasses: string[]): {
  level: "critical" | "high" | "medium" | "low";
  label: string;
  colour: string;
} {
  const lower = dataClasses.map((d) => d.toLowerCase());

  const hasCritical = lower.some(
    (d) =>
      d.includes("password") ||
      d.includes("credit card") ||
      d.includes("bank") ||
      d.includes("financial") ||
      d.includes("social security") ||
      d.includes("government id")
  );

  const hasHigh = lower.some(
    (d) =>
      d.includes("phone") ||
      d.includes("physical address") ||
      d.includes("date of birth") ||
      d.includes("security question")
  );

  if (hasCritical) {
    return { level: "critical", label: "Critical", colour: "text-red" };
  }
  if (hasHigh) {
    return { level: "high", label: "High", colour: "text-amber" };
  }
  if (lower.some((d) => d.includes("email") || d.includes("username"))) {
    return { level: "medium", label: "Medium", colour: "text-amber" };
  }
  return { level: "low", label: "Low", colour: "text-blue" };
}

/**
 * Strip HTML tags from HIBP breach descriptions.
 */
function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}

// ── Component ────────────────────────────────────────────────────────────────

export default function DataBreachCheckerPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BreachResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const trimmed = email.trim();
    if (!trimmed) return;

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/breach-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setResult(data as BreachResult);
    } catch {
      setError(
        "Could not connect to the breach check service. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setEmail("");
    setResult(null);
    setError(null);
  }

  return (
    <ToolLayout
      title="Data Breach Checker"
      description="Check if your email address has been exposed in known data breaches"
      whatItChecks="We check your email against the Have I Been Pwned database — the world's largest collection of known data breaches — to see if your credentials may have been compromised."
    >
      {/* Email input */}
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit}>
            <label
              htmlFor="email-input"
              className="mb-2 block text-sm font-medium text-navy"
            >
              Email address to check
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-12 flex-1 rounded-lg border border-input bg-background px-4 text-base outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/20"
                autoComplete="email"
                disabled={loading}
                required
              />
              <Button
                type="submit"
                className="h-12 gap-2 bg-blue px-6 hover:bg-blue/90"
                disabled={loading || !email.trim()}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Checking...
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4" />
                    Check for Breaches
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Error */}
      {error && (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-red/30 bg-red/5 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red" />
          <p className="text-sm text-red">{error}</p>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="mt-6 space-y-6">
          {/* Demo mode banner */}
          {result.isDemo && (
            <div className="flex items-start gap-3 rounded-xl border border-blue/30 bg-blue/5 p-4">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue" />
              <div>
                <p className="text-sm font-semibold text-navy">
                  Demo Mode &mdash; Sample Results
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  These are sample results for demonstration purposes. To check
                  against real breach data, a Have I Been Pwned API key needs to
                  be configured. Contact your administrator to set up the{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                    HIBP_API_KEY
                  </code>{" "}
                  environment variable.
                </p>
              </div>
            </div>
          )}

          {/* Summary */}
          {!result.found ? (
            <Card>
              <CardContent className="py-8 text-center">
                <ShieldCheck className="mx-auto h-16 w-16 text-green" />
                <h2 className="mt-4 text-xl font-semibold text-navy">
                  Good news! No breaches found for this email.
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Your email address was not found in any known data breaches.
                  Keep up the good security practices!
                </p>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-6">
                <div className="flex items-start gap-4">
                  <ShieldAlert className="h-12 w-12 shrink-0 text-red" />
                  <div>
                    <h2 className="text-xl font-semibold text-red">
                      Your email was found in {result.count} data{" "}
                      {result.count === 1 ? "breach" : "breaches"}
                    </h2>
                    <p className="mt-1 text-muted-foreground">
                      Your email address and associated data may have been
                      exposed. Review the details below and take action to
                      protect your accounts.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Individual breach cards */}
          {result.found && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-navy">
                Breach Details
              </h3>
              {result.breaches.map((breach) => {
                const severity = getBreachSeverity(breach.dataClasses);
                return (
                  <Card key={breach.name}>
                    <CardHeader>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <CardTitle className="text-navy">
                          {breach.name}
                        </CardTitle>
                        <Badge
                          variant="outline"
                          className={`${severity.colour} border-current`}
                        >
                          {severity.label} Severity
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {/* Meta info */}
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" />
                            Breach date: {formatDate(breach.breachDate)}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="h-4 w-4" />
                            {formatNumber(breach.pwnCount)} accounts affected
                          </span>
                          {breach.domain && (
                            <span className="text-muted-foreground">
                              Domain: {breach.domain}
                            </span>
                          )}
                        </div>

                        {/* Description */}
                        <p className="text-sm text-muted-foreground">
                          {stripHtml(breach.description)}
                        </p>

                        {/* Data types exposed */}
                        <div>
                          <p className="mb-2 text-sm font-medium text-navy">
                            Data exposed:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {breach.dataClasses.map((dataClass) => (
                              <Badge
                                key={dataClass}
                                variant="secondary"
                              >
                                {dataClass}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Verified badge */}
                        {breach.isVerified && (
                          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <CheckCircle className="h-3.5 w-3.5 text-green" />
                            Verified breach
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Remediation checklist — always shown after results */}
          <Card>
            <CardHeader>
              <CardTitle className="text-navy">
                Recommended Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                {result.found
                  ? "Take these steps to protect yourself after a data breach:"
                  : "Even with no breaches found, these best practices will help keep your accounts safe:"}
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                  <span className="text-sm text-muted-foreground">
                    <span className="font-medium text-navy">
                      Change passwords
                    </span>{" "}
                    for any affected services, and any other accounts that use
                    the same password.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                  <span className="text-sm text-muted-foreground">
                    <span className="font-medium text-navy">
                      Enable multi-factor authentication (MFA)
                    </span>{" "}
                    on all accounts, especially email, banking, and cloud
                    services.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                  <span className="text-sm text-muted-foreground">
                    <span className="font-medium text-navy">
                      Check for suspicious activity
                    </span>{" "}
                    on your accounts, including unexpected logins, changed
                    settings, or unfamiliar transactions.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                  <span className="text-sm text-muted-foreground">
                    <span className="font-medium text-navy">
                      Consider credit monitoring
                    </span>{" "}
                    if financial data, identity documents, or physical addresses
                    were exposed in the breach.
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              variant="outline"
              onClick={handleReset}
              className="gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Check Another Email
            </Button>
            <Link href="/services" className={cn(buttonVariants(), "gap-2 bg-blue hover:bg-blue/90")}>
                Protect Your Business
                <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </ToolLayout>
  );
}

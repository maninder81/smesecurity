"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Search,
  Loader2,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronUp,
  Send,
  ArrowRight,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { ResultBadge } from "@/components/tools/ResultBadge";
import { ScoreRing } from "@/components/tools/ScoreRing";

// ── Types ────────────────────────────────────────────────────────────────────

interface SpfResult {
  found: boolean;
  record?: string;
  strict: boolean;
  warnings: string[];
}

interface DmarcResult {
  found: boolean;
  record?: string;
  policy?: string;
  reportingConfigured: boolean;
  warnings: string[];
}

interface DkimSelectorResult {
  name: string;
  found: boolean;
}

interface DkimResult {
  found: boolean;
  selectors: DkimSelectorResult[];
}

interface MxResult {
  found: boolean;
  records: string[];
}

interface EmailSecurityResults {
  domain: string;
  spf: SpfResult;
  dmarc: DmarcResult;
  dkim: DkimResult;
  mx: MxResult;
  overallGrade: "A" | "B" | "C" | "D" | "F";
  checkedAt: string;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function gradeToScore(grade: string): number {
  const map: Record<string, number> = { A: 95, B: 75, C: 55, D: 35, F: 15 };
  return map[grade] ?? 0;
}

function getStatusForCheck(found: boolean, warnings: string[]): "pass" | "warn" | "fail" {
  if (!found) return "fail";
  if (warnings.length > 0) return "warn";
  return "pass";
}

function getDkimStatus(dkim: DkimResult): "pass" | "warn" | "fail" {
  if (!dkim.found) return "fail";
  const foundCount = dkim.selectors.filter((s) => s.found).length;
  if (foundCount >= 2) return "pass";
  return "warn";
}

const FIX_GUIDANCE: Record<string, { fail: string; warn: string }> = {
  spf: {
    fail: 'Add an SPF record to your domain\'s DNS. A basic record looks like: v=spf1 include:_spf.google.com -all (adjust the include for your email provider). Ask your IT provider or hosting company to add this as a TXT record on your domain.',
    warn: "Your SPF record exists but could be stronger. Review the warnings above and update your DNS TXT record accordingly. If you use multiple email services, make sure they are all included.",
  },
  dmarc: {
    fail: 'Add a DMARC record by creating a TXT record at _dmarc.yourdomain.com. Start with: v=DMARC1; p=none; rua=mailto:dmarc-reports@yourdomain.com — then gradually move the policy to "quarantine" and then "reject" once you are confident legitimate emails are passing.',
    warn: "Your DMARC record is in place but could be improved. Review the warnings above. Consider tightening the policy to \"reject\" and ensuring reporting addresses are configured.",
  },
  dkim: {
    fail: "DKIM signing needs to be enabled through your email provider. If you use Google Workspace, Microsoft 365, or another hosted email service, follow their DKIM setup guide. They will provide DNS records (typically CNAME or TXT) to add to your domain.",
    warn: "DKIM is partially configured. Ensure all email-sending services (marketing platforms, transactional email, etc.) have their own DKIM selectors set up.",
  },
  mx: {
    fail: "No MX records were found for your domain. This means your domain cannot receive email. If you use email, contact your hosting or email provider to configure MX records.",
    warn: "MX records are present but may need review.",
  },
};

// ── Expandable Section Component ─────────────────────────────────────────────

function CheckSection({
  title,
  icon: Icon,
  status,
  record,
  warnings,
  fixKey,
  children,
}: {
  title: string;
  icon: typeof Shield;
  status: "pass" | "warn" | "fail";
  record?: string;
  warnings: string[];
  fixKey: string;
  children?: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(status !== "pass");

  return (
    <Card className="overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Icon
            className="h-5 w-5 shrink-0"
            style={{
              color:
                status === "pass"
                  ? "#10B981"
                  : status === "warn"
                  ? "#F59E0B"
                  : "#EF4444",
            }}
          />
          <span className="font-medium text-navy">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <ResultBadge status={status} label={title} />
          {expanded ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="border-t px-4 pb-4 pt-3 space-y-3">
          {/* Record display */}
          {record && (
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                Record Found
              </p>
              <code className="block rounded-md bg-muted/50 p-3 text-xs font-mono text-navy break-all leading-relaxed">
                {record}
              </code>
            </div>
          )}

          {/* Additional children (e.g. DKIM selectors, MX records) */}
          {children}

          {/* Warnings */}
          {warnings.length > 0 && (
            <div className="space-y-2">
              {warnings.map((warning, i) => (
                <div key={i} className="flex gap-2 rounded-md bg-amber/5 border border-amber/20 p-3">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber mt-0.5" />
                  <p className="text-sm text-muted-foreground">{warning}</p>
                </div>
              ))}
            </div>
          )}

          {/* Fix guidance for failing or warning checks */}
          {status !== "pass" && FIX_GUIDANCE[fixKey] && (
            <div className="rounded-md bg-blue/5 border border-blue/20 p-3">
              <p className="text-sm font-medium text-navy mb-1">
                {status === "fail" ? "How to fix this" : "How to improve this"}
              </p>
              <p className="text-sm text-muted-foreground">
                {status === "fail"
                  ? FIX_GUIDANCE[fixKey].fail
                  : FIX_GUIDANCE[fixKey].warn}
              </p>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

// ── Main Page Component ──────────────────────────────────────────────────────

export default function EmailSecurityCheckerPage() {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<EmailSecurityResults | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailSending, setEmailSending] = useState(false);

  async function handleCheck(e: React.FormEvent) {
    e.preventDefault();

    const cleanDomain = domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");

    if (!cleanDomain) {
      setError("Please enter a domain name.");
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);
    setEmailSent(false);
    setEmailError(null);

    try {
      const response = await fetch("/api/email-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: cleanDomain }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setResults(data as EmailSecurityResults);
    } catch {
      setError("Could not connect to the server. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleEmailResults(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !results) return;

    setEmailSending(true);
    setEmailError(null);
    try {
      const response = await fetch("/api/email-check/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, domain: results.domain }),
      });
      if (response.ok) {
        setEmailSent(true);
      } else {
        const data = await response.json().catch(() => ({}));
        setEmailError(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setEmailError("We couldn't connect. Check your connection and try again.");
    } finally {
      setEmailSending(false);
    }
  }

  return (
    <ToolLayout
      title="Email Security Checker"
      description="Check if your domain's email is protected against spoofing and phishing attacks"
      whatItChecks="This tool checks four key email authentication standards that protect your domain from being impersonated. SPF (Sender Policy Framework) defines which mail servers are allowed to send email on behalf of your domain. DKIM (DomainKeys Identified Mail) adds a digital signature to outgoing emails so recipients can verify they haven't been tampered with. DMARC (Domain-based Message Authentication, Reporting and Conformance) ties SPF and DKIM together and tells receiving servers what to do with emails that fail authentication. MX records confirm your domain is set up to receive email and show which mail servers handle your incoming messages."
    >
      {/* ── Input Form ──────────────────────────────────────────────────── */}
      <Card className="p-6">
        <form onSubmit={handleCheck} className="space-y-4">
          <div>
            <label htmlFor="domain" className="block text-sm font-medium text-navy mb-1.5">
              Domain Name
            </label>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="domain"
                  type="text"
                  placeholder="e.g. example.com"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="pl-10"
                  disabled={loading}
                />
              </div>
              <Button
                type="submit"
                disabled={loading || !domain.trim()}
                className="bg-blue hover:bg-blue/90 min-w-[140px]"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Checking...
                  </>
                ) : (
                  <>
                    <Search className="mr-2 h-4 w-4" />
                    Check Security
                  </>
                )}
              </Button>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Enter your business domain without https:// or www (e.g. yourbusiness.com)
            </p>
          </div>
        </form>
      </Card>

      {/* ── Error State ─────────────────────────────────────────────────── */}
      {error && (
        <Card className="mt-6 border-red/20 bg-red/5 p-4">
          <div className="flex items-center gap-3">
            <XCircle className="h-5 w-5 shrink-0 text-red" />
            <p className="text-sm text-red">{error}</p>
          </div>
        </Card>
      )}

      {/* ── Loading State ───────────────────────────────────────────────── */}
      {loading && (
        <div className="mt-8 flex flex-col items-center gap-4 py-12">
          <Loader2 className="h-10 w-10 animate-spin text-blue" />
          <div className="text-center">
            <p className="font-medium text-navy">Checking email security...</p>
            <p className="text-sm text-muted-foreground">
              Looking up SPF, DKIM, DMARC and MX records for{" "}
              <span className="font-mono">{domain.trim().toLowerCase()}</span>
            </p>
          </div>
        </div>
      )}

      {/* ── Results Dashboard ───────────────────────────────────────────── */}
      {results && !loading && (
        <div className="mt-6 space-y-6">
          {/* Overall Grade */}
          <Card className="p-6">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
              <ScoreRing
                score={gradeToScore(results.overallGrade)}
                grade={results.overallGrade}
                label="Overall Grade"
                size={140}
                strokeWidth={10}
              />
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-xl font-bold text-navy">
                  {results.overallGrade === "A" && "Excellent email security"}
                  {results.overallGrade === "B" && "Good email security with room for improvement"}
                  {results.overallGrade === "C" && "Moderate email security — action recommended"}
                  {results.overallGrade === "D" && "Weak email security — your domain is at risk"}
                  {results.overallGrade === "F" && "Critical — your domain has very little email protection"}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Results for <span className="font-mono font-medium">{results.domain}</span>{" "}
                  checked on{" "}
                  {new Date(results.checkedAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </Card>

          {/* Quick Summary Badges */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <ResultBadge
              status={getStatusForCheck(results.spf.found, results.spf.warnings)}
              label="SPF Record"
            />
            <ResultBadge
              status={getStatusForCheck(results.dmarc.found, results.dmarc.warnings)}
              label="DMARC Policy"
            />
            <ResultBadge
              status={getDkimStatus(results.dkim)}
              label="DKIM Signing"
            />
            <ResultBadge
              status={results.mx.found ? "pass" : "fail"}
              label="MX Records"
            />
          </div>

          {/* Detailed Check Sections */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-navy">Detailed Results</h3>

            {/* SPF */}
            <CheckSection
              title="SPF (Sender Policy Framework)"
              icon={results.spf.found ? ShieldCheck : ShieldAlert}
              status={getStatusForCheck(results.spf.found, results.spf.warnings)}
              record={results.spf.record}
              warnings={results.spf.warnings}
              fixKey="spf"
            >
              {results.spf.found && (
                <div className="flex items-center gap-2 text-sm">
                  {results.spf.strict ? (
                    <Badge variant="outline" className="bg-green/10 text-green border-green/20">
                      <CheckCircle className="mr-1 h-3 w-3" />
                      Strict enforcement (-all)
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-amber/10 text-amber border-amber/20">
                      <AlertTriangle className="mr-1 h-3 w-3" />
                      Not strictly enforced
                    </Badge>
                  )}
                </div>
              )}
            </CheckSection>

            {/* DMARC */}
            <CheckSection
              title="DMARC (Domain-based Message Authentication)"
              icon={results.dmarc.found ? ShieldCheck : ShieldAlert}
              status={getStatusForCheck(results.dmarc.found, results.dmarc.warnings)}
              record={results.dmarc.record}
              warnings={results.dmarc.warnings}
              fixKey="dmarc"
            >
              {results.dmarc.found && (
                <div className="flex flex-wrap gap-2 text-sm">
                  <Badge
                    variant="outline"
                    className={
                      results.dmarc.policy === "reject"
                        ? "bg-green/10 text-green border-green/20"
                        : results.dmarc.policy === "quarantine"
                        ? "bg-amber/10 text-amber border-amber/20"
                        : "bg-red/10 text-red border-red/20"
                    }
                  >
                    Policy: {results.dmarc.policy || "not set"}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={
                      results.dmarc.reportingConfigured
                        ? "bg-green/10 text-green border-green/20"
                        : "bg-amber/10 text-amber border-amber/20"
                    }
                  >
                    {results.dmarc.reportingConfigured ? (
                      <>
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Reporting configured
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="mr-1 h-3 w-3" />
                        No reporting
                      </>
                    )}
                  </Badge>
                </div>
              )}
            </CheckSection>

            {/* DKIM */}
            <CheckSection
              title="DKIM (DomainKeys Identified Mail)"
              icon={results.dkim.found ? ShieldCheck : ShieldAlert}
              status={getDkimStatus(results.dkim)}
              warnings={
                !results.dkim.found
                  ? [
                      "No DKIM records found for common selectors. Your outgoing emails are not cryptographically signed, making it easier for attackers to spoof your domain.",
                    ]
                  : []
              }
              fixKey="dkim"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                  Selectors Checked
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {results.dkim.selectors.map((selector) => (
                    <div
                      key={selector.name}
                      className="flex items-center gap-2 rounded-md border p-2 text-sm"
                    >
                      {selector.found ? (
                        <CheckCircle className="h-4 w-4 text-green shrink-0" />
                      ) : (
                        <XCircle className="h-4 w-4 text-muted-foreground/40 shrink-0" />
                      )}
                      <code className="font-mono text-xs">{selector.name}</code>
                    </div>
                  ))}
                </div>
                {!results.dkim.found && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Note: We check common DKIM selectors (google, default, selector1, selector2, k1).
                    Your provider may use a custom selector not listed here.
                  </p>
                )}
              </div>
            </CheckSection>

            {/* MX */}
            <CheckSection
              title="MX (Mail Exchange) Records"
              icon={results.mx.found ? ShieldCheck : ShieldAlert}
              status={results.mx.found ? "pass" : "fail"}
              warnings={
                !results.mx.found
                  ? ["No MX records found. This domain cannot receive email."]
                  : []
              }
              fixKey="mx"
            >
              {results.mx.found && results.mx.records.length > 0 && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                    Mail Servers (by priority)
                  </p>
                  <div className="space-y-1">
                    {results.mx.records.map((record, i) => (
                      <code
                        key={i}
                        className="block rounded-md bg-muted/50 px-3 py-2 text-xs font-mono text-navy"
                      >
                        {record}
                      </code>
                    ))}
                  </div>
                </div>
              )}
            </CheckSection>
          </div>

          {/* ── Email Results ───────────────────────────────── */}
          <Card className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="flex-1">
                <h3 className="text-base font-semibold text-navy">
                  Email yourself a copy of these results
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Optional. We&apos;ll send one email with a summary and recommendations. It won&apos;t subscribe you to anything.
                </p>
                {emailSent ? (
                  <div className="mt-3 flex items-center gap-2 text-sm text-green">
                    <CheckCircle className="h-4 w-4" />
                    Sent. It should reach your inbox shortly.
                  </div>
                ) : (
                  <form onSubmit={handleEmailResults} className="mt-3 flex gap-2">
                    <Input
                      type="email"
                      required
                      aria-label="Your email address"
                      placeholder="you@yourbusiness.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="max-w-xs"
                    />
                    <Button
                      type="submit"
                      aria-label="Send results"
                      variant="outline"
                      disabled={!email || emailSending}
                    >
                      {emailSending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                    </Button>
                  </form>
                )}
                {emailError && (
                  <p role="alert" className="mt-2 text-sm text-red">{emailError}</p>
                )}
              </div>
            </div>
          </Card>

          {/* ── CTA ────────────────────────────────────────────────────────── */}
          {results.overallGrade !== "A" && (
            <Card className="border-blue/20 bg-blue/5 p-6">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <Shield className="h-10 w-10 shrink-0 text-blue" />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-navy">
                    Need help fixing your email security?
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Our team can configure SPF, DKIM and DMARC properly for your domain — usually
                    within a business day. We will make sure your legitimate emails still get delivered.
                  </p>
                </div>
                <Link href="/contact" className={cn(buttonVariants(), "bg-blue hover:bg-blue/90 shrink-0")}>
                    Get help fixing this
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </Card>
          )}
        </div>
      )}
    </ToolLayout>
  );
}

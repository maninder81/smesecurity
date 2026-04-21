"use client";

import { useState, useEffect } from "react";
import { Shield, RefreshCw, CheckCircle, XCircle, AlertTriangle, HelpCircle, Globe, Mail, Lock, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { getDomainCheckResult, setDomainCheckResult } from "@/lib/grc/demo-store";
import { cn } from "@/lib/utils";
import type { DomainCheckResult, CheckItem, CheckItemStatus } from "@/lib/grc/types";

// ── Status icon + colour ───────────────────────────────────────────

const STATUS_ICON: Record<CheckItemStatus, React.ComponentType<{ className?: string }>> = {
  pass: CheckCircle,
  fail: XCircle,
  warn: AlertTriangle,
  unknown: HelpCircle,
};
const STATUS_COLOUR: Record<CheckItemStatus, string> = {
  pass: "text-green",
  fail: "text-red-500",
  warn: "text-amber-500",
  unknown: "text-muted-foreground",
};
const STATUS_BG: Record<CheckItemStatus, string> = {
  pass: "bg-green/10 border-green/20",
  fail: "bg-red-50 border-red-200",
  warn: "bg-amber-50 border-amber-200",
  unknown: "bg-muted border-border",
};

const GRADE_COLOUR: Record<string, string> = {
  A: "text-green bg-green/10",
  B: "text-blue bg-blue/10",
  C: "text-amber-600 bg-amber-50",
  D: "text-orange-600 bg-orange-50",
  F: "text-red-600 bg-red-50",
};

const CHECK_META = [
  { key: "spf", label: "SPF", icon: Mail, desc: "Sender Policy Framework — prevents email spoofing" },
  { key: "dmarc", label: "DMARC", icon: Shield, desc: "Email authentication policy and reporting" },
  { key: "mx", label: "MX Records", icon: Server, desc: "Mail exchange servers configured" },
  { key: "https", label: "HTTPS", icon: Globe, desc: "Website reachable over encrypted HTTPS" },
  { key: "ssl_valid", label: "SSL Certificate", icon: Lock, desc: "SSL/TLS certificate valid and not expiring soon" },
  { key: "dnssec", label: "DNSSEC", icon: Shield, desc: "DNS Security Extensions protect against DNS spoofing" },
] as const;

function CheckRow({ meta, item }: { meta: typeof CHECK_META[number]; item: CheckItem }) {
  const Icon = STATUS_ICON[item.status];
  const MetaIcon = meta.icon;
  return (
    <div className={cn("rounded-lg border p-4", STATUS_BG[item.status])}>
      <div className="flex items-start gap-3">
        <MetaIcon className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-sm font-semibold text-navy">{meta.label}</span>
              <span className="ml-2 text-xs text-muted-foreground">{meta.desc}</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <Icon className={cn("h-4 w-4", STATUS_COLOUR[item.status])} />
              <span className={cn("text-xs font-medium capitalize", STATUS_COLOUR[item.status])}>
                {item.status}
              </span>
            </div>
          </div>
          <p className="mt-1 text-sm text-navy">{item.message}</p>
          {item.detail && (
            <p className="mt-0.5 text-xs text-muted-foreground font-mono break-all">{item.detail}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DomainChecksPage() {
  const { isLoading, isDemo, org } = useGrcAuth();
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DomainCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading) {
      // Load last result from localStorage
      const cached = getDomainCheckResult();
      if (cached) setResult(cached);
      // Pre-fill domain from org
      if (org?.primary_domain) setDomain(org.primary_domain);
    }
  }, [isLoading, org]);

  async function runCheck() {
    if (!domain) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/grc/domain-check?domain=${encodeURIComponent(domain)}`);
      if (!res.ok) {
        const j = await res.json();
        throw new Error(j.error ?? "Check failed");
      }
      const data: DomainCheckResult = await res.json();
      setResult(data);
      setDomainCheckResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  if (isLoading) return null;

  return (
    <div>
      {isDemo && <DemoBanner />}
      <GrcPageHeader
        title="Domain Security Checks"
        description="Automated checks for email security, HTTPS, and DNS configuration of your domain."
      />

      {/* Input */}
      <Card className="mb-6">
        <CardContent className="p-5">
          <div className="flex gap-3">
            <Input
              value={domain}
              onChange={(e) => setDomain(e.target.value.trim())}
              placeholder="yourdomain.com"
              className="max-w-sm"
              onKeyDown={(e) => e.key === "Enter" && runCheck()}
            />
            <Button
              onClick={runCheck}
              disabled={loading || !domain}
              className="bg-blue hover:bg-blue/90"
            >
              {loading ? (
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="mr-2 h-4 w-4" />
              )}
              {loading ? "Checking…" : "Run Checks"}
            </Button>
          </div>
          {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        </CardContent>
      </Card>

      {result && (
        <>
          {/* Summary */}
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <Card>
              <CardContent className="p-5 text-center">
                <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Overall Grade</p>
                <span className={cn("text-5xl font-bold rounded-lg px-4 py-1 inline-block", GRADE_COLOUR[result.overall_grade])}>
                  {result.overall_grade}
                </span>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 text-center">
                <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Checks Passed</p>
                <p className="text-3xl font-bold text-navy">
                  {result.pass_count}<span className="text-lg text-muted-foreground">/{result.total_checks}</span>
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 text-center">
                <p className="text-xs font-medium text-muted-foreground uppercase mb-1">SSL Expiry</p>
                <p className={cn("text-3xl font-bold", result.ssl_expiry_days !== null && result.ssl_expiry_days < 30 ? "text-amber-500" : "text-navy")}>
                  {result.ssl_expiry_days !== null ? `${result.ssl_expiry_days}d` : "—"}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Detail */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center justify-between">
                <span>Security Checks for <span className="font-mono text-blue">{result.domain}</span></span>
                <span className="text-xs font-normal text-muted-foreground">
                  Checked {new Date(result.checked_at).toLocaleString()}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {CHECK_META.map((meta) => (
                <CheckRow
                  key={meta.key}
                  meta={meta}
                  item={result[meta.key] as CheckItem}
                />
              ))}
            </CardContent>
          </Card>

          {/* What to fix */}
          {result.pass_count < result.total_checks && (
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-base text-amber-600">Recommendations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {CHECK_META.filter((m) => (result[m.key] as CheckItem).status !== "pass").map((meta) => {
                  const item = result[meta.key] as CheckItem;
                  return (
                    <div key={meta.key} className="flex items-start gap-2 text-sm">
                      <span className={cn("font-semibold shrink-0", STATUS_COLOUR[item.status])}>
                        {meta.label}:
                      </span>
                      <span className="text-muted-foreground">{item.message}</span>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          )}
        </>
      )}

      {!result && !loading && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Globe className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">No Checks Run Yet</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Enter your domain above and click Run Checks to scan your email security,
              HTTPS configuration, and DNS records.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

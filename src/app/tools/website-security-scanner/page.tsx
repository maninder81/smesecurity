"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Globe,
  Loader2,
  Lock,
  ShieldCheck,
  ShieldAlert,
  Server,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  Info,
} from "lucide-react";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { ResultBadge } from "@/components/tools/ResultBadge";
import { ScoreRing } from "@/components/tools/ScoreRing";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

// ---------------------------------------------------------------------------
// Types (mirroring the server-side ScanResult)
// ---------------------------------------------------------------------------

interface HeaderResult {
  name: string;
  found: boolean;
  value?: string;
  grade: "pass" | "warn" | "fail";
  recommendation: string;
}

interface ScanResult {
  ssl: {
    valid: boolean;
    issuer: string;
    expiryDate: string;
    daysUntilExpiry: number;
    grade: "pass" | "warn" | "fail";
  };
  headers: HeaderResult[];
  https: {
    enforced: boolean;
    grade: "pass" | "fail";
  };
  server: {
    software?: string;
    poweredBy?: string;
    exposed: boolean;
  };
  overallScore: number;
  overallGrade: string;
}

// ---------------------------------------------------------------------------
// Loading messages shown while scanning
// ---------------------------------------------------------------------------

const PROGRESS_MESSAGES = [
  "Connecting to website...",
  "Checking SSL certificate...",
  "Analysing security headers...",
  "Testing HTTPS enforcement...",
  "Detecting server technology...",
  "Calculating security score...",
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function WebsiteSecurityScannerPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [progressIndex, setProgressIndex] = useState(0);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleScan(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setResult(null);
    setError(null);
    setProgressIndex(0);

    // Cycle through progress messages
    const interval = setInterval(() => {
      setProgressIndex((prev) =>
        prev < PROGRESS_MESSAGES.length - 1 ? prev + 1 : prev,
      );
    }, 2500);

    try {
      const res = await fetch("/api/website-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setResult(data.result);
    } catch {
      setError(
        "Could not reach the scanning service. Please check your connection and try again.",
      );
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  }

  // Compute category-level summary grades
  const headersPassCount = result
    ? result.headers.filter((h) => h.grade === "pass").length
    : 0;
  const headersTotalCount = result ? result.headers.length : 0;

  return (
    <ToolLayout
      title="Website Security Scanner"
      description="Instantly check your website's SSL certificate, security headers, HTTPS enforcement, and server configuration -- no sign-up required."
      whatItChecks="This scanner checks your SSL/TLS certificate validity and expiry, seven critical HTTP security headers (Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, Strict-Transport-Security, Referrer-Policy, Permissions-Policy, X-XSS-Protection), whether HTTP traffic is redirected to HTTPS, and whether your server software version is exposed. Each check is graded and contributes to an overall security score from 0 to 100."
    >
      {/* ----------------------------------------------------------------- */}
      {/* Input form */}
      {/* ----------------------------------------------------------------- */}
      <form onSubmit={handleScan} className="flex gap-3">
        <div className="relative flex-1">
          <Globe className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="e.g. example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="h-10 pl-10"
            disabled={loading}
          />
        </div>
        <Button
          type="submit"
          disabled={loading || !url.trim()}
          className="h-10 bg-blue px-6 hover:bg-blue/90"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Scanning...
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4" />
              Scan Website
            </>
          )}
        </Button>
      </form>

      {/* ----------------------------------------------------------------- */}
      {/* Loading state */}
      {/* ----------------------------------------------------------------- */}
      {loading && (
        <Card className="mt-6">
          <CardContent className="flex flex-col items-center py-12">
            <Loader2 className="h-10 w-10 animate-spin text-blue" />
            <p className="mt-4 text-sm font-medium text-navy">
              {PROGRESS_MESSAGES[progressIndex]}
            </p>
            <div className="mt-4 flex gap-1">
              {PROGRESS_MESSAGES.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 w-6 rounded-full transition-colors ${
                    i <= progressIndex ? "bg-blue" : "bg-muted"
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* ----------------------------------------------------------------- */}
      {/* Error state */}
      {/* ----------------------------------------------------------------- */}
      {error && (
        <Card className="mt-6 border-red/30">
          <CardContent className="flex items-start gap-3 pt-2">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red" />
            <div>
              <p className="text-sm font-medium text-navy">Scan failed</p>
              <p className="mt-1 text-sm text-muted-foreground">{error}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* ----------------------------------------------------------------- */}
      {/* Results */}
      {/* ----------------------------------------------------------------- */}
      {result && (
        <div className="mt-8 space-y-8">
          {/* Overall score + category overview */}
          <div className="grid gap-6 sm:grid-cols-[auto_1fr]">
            <div className="flex justify-center">
              <ScoreRing
                score={result.overallScore}
                size={140}
                strokeWidth={10}
                grade={result.overallGrade}
                label="Overall Score"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <CategoryCard
                label="SSL / TLS"
                grade={result.ssl.grade}
                icon={<Lock className="h-5 w-5" />}
              />
              <CategoryCard
                label="Headers"
                grade={
                  headersPassCount === headersTotalCount
                    ? "pass"
                    : headersPassCount >= headersTotalCount / 2
                      ? "warn"
                      : "fail"
                }
                subtitle={`${headersPassCount}/${headersTotalCount} present`}
                icon={<ShieldCheck className="h-5 w-5" />}
              />
              <CategoryCard
                label="HTTPS"
                grade={result.https.grade}
                icon={<Globe className="h-5 w-5" />}
              />
            </div>
          </div>

          {/* SSL Certificate details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-navy">
                <Lock className="h-5 w-5" />
                SSL / TLS Certificate
              </CardTitle>
              <CardDescription>
                Details about the site&apos;s SSL/TLS certificate
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ResultBadge
                status={result.ssl.grade}
                label={
                  result.ssl.valid
                    ? `Valid certificate issued by ${result.ssl.issuer}`
                    : "Certificate is invalid or not trusted"
                }
              />
              <ResultBadge
                status={
                  result.ssl.daysUntilExpiry > 30
                    ? "pass"
                    : result.ssl.daysUntilExpiry > 0
                      ? "warn"
                      : "fail"
                }
                label={
                  result.ssl.expiryDate !== "Unknown"
                    ? result.ssl.expiryDate < new Date().toISOString().slice(0, 10)
                      ? `Expired on ${result.ssl.expiryDate}`
                      : `Expires ${result.ssl.expiryDate} (${result.ssl.daysUntilExpiry} days remaining)`
                    : "Could not determine certificate expiry"
                }
              />
              {result.ssl.grade === "fail" && (
                <FixExplanation
                  title="Your SSL certificate needs attention"
                  explanation="Your website either has no SSL certificate, an expired certificate, or a certificate that browsers don't trust. This means visitors will see a 'Not Secure' warning. Contact your hosting provider or use a free certificate authority like Let's Encrypt to obtain a valid certificate."
                />
              )}
              {result.ssl.grade === "warn" && (
                <FixExplanation
                  title="Your SSL certificate is expiring soon"
                  explanation={`Your certificate expires in ${result.ssl.daysUntilExpiry} days. Most hosting providers offer auto-renewal. Check your hosting dashboard to ensure auto-renewal is enabled, or renew it manually before it expires.`}
                />
              )}
            </CardContent>
          </Card>

          {/* HTTPS enforcement */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-navy">
                <Globe className="h-5 w-5" />
                HTTPS Enforcement
              </CardTitle>
              <CardDescription>
                Whether HTTP traffic is automatically redirected to HTTPS
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ResultBadge
                status={result.https.grade}
                label={
                  result.https.enforced
                    ? "HTTP requests are redirected to HTTPS"
                    : "HTTP requests are NOT redirected to HTTPS"
                }
              />
              {result.https.grade === "fail" && (
                <FixExplanation
                  title="HTTP traffic is not being redirected"
                  explanation="Visitors who type your address without 'https://' are served an unencrypted version of your site. Set up a server-level redirect (e.g. in your .htaccess, nginx config, or hosting dashboard) so all HTTP requests are automatically redirected to HTTPS."
                />
              )}
            </CardContent>
          </Card>

          {/* Security headers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-navy">
                <ShieldCheck className="h-5 w-5" />
                Security Headers
              </CardTitle>
              <CardDescription>
                HTTP response headers that protect against common web attacks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {result.headers.map((header) => (
                <div key={header.name}>
                  <ResultBadge
                    status={header.grade}
                    label={
                      header.found
                        ? `${header.name} is set`
                        : `${header.name} is missing`
                    }
                  />
                  {header.found && header.value && (
                    <p className="ml-8 mt-1 break-all text-xs text-muted-foreground font-mono">
                      {header.value.length > 120
                        ? `${header.value.slice(0, 120)}...`
                        : header.value}
                    </p>
                  )}
                  {!header.found && (
                    <FixExplanation
                      title={`Missing: ${header.name}`}
                      explanation={header.recommendation}
                    />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Technology / server exposure */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-navy">
                <Server className="h-5 w-5" />
                Server Technology
              </CardTitle>
              <CardDescription>
                Information your server reveals about itself
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {result.server.software && (
                <ResultBadge
                  status="warn"
                  label={`Server header exposes: ${result.server.software}`}
                />
              )}
              {result.server.poweredBy && (
                <ResultBadge
                  status="warn"
                  label={`X-Powered-By header exposes: ${result.server.poweredBy}`}
                />
              )}
              {!result.server.exposed && (
                <ResultBadge
                  status="pass"
                  label="Server technology is not exposed in response headers"
                />
              )}
              {result.server.exposed && (
                <FixExplanation
                  title="Your server software version is visible"
                  explanation="Revealing your server software and version makes it easier for attackers to find known vulnerabilities. Remove or obscure the Server and X-Powered-By headers in your web server configuration. In Apache, use 'ServerTokens Prod'. In nginx, use 'server_tokens off'. For frameworks like Express, disable the X-Powered-By header."
                />
              )}
            </CardContent>
          </Card>

          {/* CTA */}
          <Card className="border-blue/30 bg-blue/5">
            <CardContent className="flex flex-col items-center py-8 text-center sm:flex-row sm:text-left sm:justify-between sm:py-6">
              <div>
                <h3 className="text-lg font-semibold text-navy">
                  Need help fixing these issues?
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Our team can implement all recommended security improvements for you.
                </p>
              </div>
              <Link href="/contact" className={cn(buttonVariants(), "mt-4 bg-blue hover:bg-blue/90 sm:mt-0")}>
                  Fix this for me
                  <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        </div>
      )}
    </ToolLayout>
  );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function CategoryCard({
  label,
  grade,
  subtitle,
  icon,
}: {
  label: string;
  grade: "pass" | "warn" | "fail";
  subtitle?: string;
  icon: React.ReactNode;
}) {
  const colourMap = {
    pass: { bg: "bg-green/10", text: "text-green", border: "border-green/20" },
    warn: { bg: "bg-amber/10", text: "text-amber", border: "border-amber/20" },
    fail: { bg: "bg-red/10", text: "text-red", border: "border-red/20" },
  };
  const c = colourMap[grade];
  const gradeLabel = { pass: "Pass", warn: "Warning", fail: "Fail" }[grade];

  return (
    <div
      className={`flex flex-col items-center gap-1 rounded-xl border p-4 ${c.bg} ${c.border}`}
    >
      <div className={c.text}>{icon}</div>
      <span className="text-sm font-medium text-navy">{label}</span>
      <span className={`text-xs font-semibold ${c.text}`}>{gradeLabel}</span>
      {subtitle && (
        <span className="text-xs text-muted-foreground">{subtitle}</span>
      )}
    </div>
  );
}

function FixExplanation({
  title,
  explanation,
}: {
  title: string;
  explanation: string;
}) {
  return (
    <div className="ml-8 mt-2 rounded-lg border border-amber/20 bg-amber/5 p-3">
      <div className="flex items-start gap-2">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
        <div>
          <p className="text-sm font-medium text-navy">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{explanation}</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Lock, AlertTriangle, CheckCircle2 } from "lucide-react";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { ScannerDisclaimer } from "@/components/tools/ScannerDisclaimer";
import { FindingsList } from "@/components/tools/FindingsList";
import { ScoreRing } from "@/components/tools/ScoreRing";
import type { SslMonitorResult } from "@/lib/tools/ssl-monitor";

type ScanState = "idle" | "scanning" | "done" | "error";

function DaysRing({ days, isExpired }: { days: number; isExpired: boolean }) {
  const pct = isExpired ? 0 : Math.min(100, Math.round((days / 365) * 100));
  const colour = isExpired ? "#EF4444" : days < 14 ? "#EF4444" : days < 30 ? "#F97316" : days < 60 ? "#F59E0B" : "#10B981";

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-24 w-24">
        <svg className="h-24 w-24 -rotate-90" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-muted" />
          <circle
            cx="18" cy="18" r="15.9" fill="none"
            stroke={colour} strokeWidth="2.5"
            strokeDasharray={`${pct} 100`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold" style={{ color: colour }}>
            {isExpired ? "EXP" : days}
          </span>
          <span className="text-[10px] text-muted-foreground">{isExpired ? "ired" : "days"}</span>
        </div>
      </div>
    </div>
  );
}

export default function SslMonitorPage() {
  const [domain, setDomain] = useState("");
  const [authorised, setAuthorised] = useState(false);
  const [state, setState] = useState<ScanState>("idle");
  const [result, setResult] = useState<SslMonitorResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!authorised || !domain.trim()) return;
    setState("scanning");
    setResult(null);
    setErrorMsg("");
    try {
      const res = await fetch("/api/tools/ssl-monitor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domain.trim() }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Check failed" }));
        throw new Error((err as { error?: string }).error ?? "Check failed");
      }
      const data: SslMonitorResult = await res.json();
      setResult(data);
      setState("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "An error occurred");
      setState("error");
    }
  }

  return (
    <ToolLayout
      title="SSL Certificate Monitor"
      description="Check your SSL certificate validity, expiry date, HTTPS redirect, and HSTS configuration."
      whatItChecks="Retrieves the SSL certificate via direct TLS connection, checks expiry date and days remaining, detects self-signed certificates, verifies HTTP→HTTPS redirect, and inspects the HSTS Strict-Transport-Security header."
    >
      <div className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-navy" htmlFor="ssl-domain">
              Domain
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="ssl-domain"
                  type="text"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="example.com"
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-blue/30"
                  disabled={state === "scanning"}
                />
              </div>
              <button
                type="submit"
                disabled={!authorised || !domain.trim() || state === "scanning"}
                className="px-4 py-2 rounded-md bg-blue text-white text-sm font-medium disabled:opacity-50 hover:bg-blue/90 transition-colors shrink-0"
              >
                {state === "scanning" ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Checking…
                  </span>
                ) : "Check SSL"}
              </button>
            </div>
          </div>
          <ScannerDisclaimer onAuthorised={setAuthorised} />
        </form>

        {state === "scanning" && (
          <div className="rounded-lg border border-blue/20 bg-blue/5 p-6 text-center space-y-2">
            <div className="h-8 w-8 border-4 border-blue/20 border-t-blue rounded-full animate-spin mx-auto" />
            <p className="text-sm text-muted-foreground">Connecting to SSL endpoint…</p>
          </div>
        )}

        {state === "error" && (
          <div className="rounded-lg border border-red/20 bg-red/5 p-4 flex gap-3">
            <AlertTriangle className="h-5 w-5 text-red shrink-0 mt-0.5" />
            <p className="text-sm text-navy">{errorMsg}</p>
          </div>
        )}

        {state === "done" && result && (
          <div className="space-y-6">
            {/* Summary card */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <ScoreRing
                  score={result.score}
                  grade={result.grade}
                  size={100}
                />
                {result.cert && (
                  <DaysRing days={result.cert.daysRemaining} isExpired={result.cert.isExpired} />
                )}
                <div className="flex-1 space-y-2 text-xs">
                  <h2 className="text-sm font-bold text-navy">{result.domain}</h2>
                  {result.cert && (
                    <>
                      <div>
                        <span className="text-muted-foreground">Issued by: </span>
                        <span className="text-navy">{result.cert.issuer}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Valid until: </span>
                        <span className="text-navy">
                          {new Date(result.cert.validTo).toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric" })}
                        </span>
                      </div>
                      {result.cert.subjectAltNames.length > 0 && (
                        <div>
                          <span className="text-muted-foreground">Covers: </span>
                          <span className="text-navy">{result.cert.subjectAltNames.slice(0, 5).join(", ")}{result.cert.subjectAltNames.length > 5 ? `…+${result.cert.subjectAltNames.length - 5}` : ""}</span>
                        </div>
                      )}
                    </>
                  )}
                  <div className="flex gap-3 mt-2">
                    {[
                      { label: "HTTPS Redirect", ok: result.httpsRedirect },
                      { label: "HSTS", ok: !!result.hsts },
                    ].map(({ label, ok }) => (
                      <div key={label} className={`flex items-center gap-1 ${ok ? "text-green" : "text-red"}`}>
                        {ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Monitoring CTA */}
            <div className="rounded-lg border border-amber/20 bg-amber/5 p-4 flex gap-3 items-center">
              <Lock className="h-5 w-5 text-amber shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-navy">Set up Certificate Monitoring</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Get email alerts before your certificate expires. Continuous monitoring coming soon.
                </p>
              </div>
            </div>

            <FindingsList findings={result.findings} showFilter />
          </div>
        )}
      </div>
    </ToolLayout>
  );
}

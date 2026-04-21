"use client";

import { useState } from "react";
import { Mail, AlertTriangle } from "lucide-react";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { ScannerDisclaimer } from "@/components/tools/ScannerDisclaimer";
import { SpoofPreview } from "@/components/tools/SpoofPreview";
import { FindingsList } from "@/components/tools/FindingsList";
import type { SpoofTestResult } from "@/lib/tools/spoof-test";

type ScanState = "idle" | "scanning" | "done" | "error";

const RISK_COLOURS: Record<string, string> = {
  critical: "bg-red/10 border-red/20 text-red",
  high: "bg-orange-500/10 border-orange-500/20 text-orange-500",
  medium: "bg-amber/10 border-amber/20 text-amber",
  low: "bg-green/10 border-green/20 text-green",
};

export default function SpoofTestPage() {
  const [domain, setDomain] = useState("");
  const [authorised, setAuthorised] = useState(false);
  const [state, setState] = useState<ScanState>("idle");
  const [result, setResult] = useState<SpoofTestResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!authorised || !domain.trim()) return;

    setState("scanning");
    setResult(null);
    setErrorMsg("");

    try {
      const res = await fetch("/api/tools/spoof-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domain.trim() }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Test failed" }));
        throw new Error((err as { error?: string }).error ?? "Test failed");
      }
      const data: SpoofTestResult = await res.json();
      setResult(data);
      setState("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "An error occurred");
      setState("error");
    }
  }

  return (
    <ToolLayout
      title="Email Spoofing Tester"
      description="Check whether attackers could send spoofed emails from your domain by analysing SPF, DMARC, and DKIM configuration."
      whatItChecks="Parses your SPF record for mechanisms and policy strength, checks DMARC policy (none/quarantine/reject), probes 14 common DKIM selectors, and computes a predicted outcome: BLOCKED, QUARANTINED, FLAGGED, or DELIVERED."
    >
      <div className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-navy" htmlFor="spoof-domain">
              Your Domain
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="spoof-domain"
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
                    Testing…
                  </span>
                ) : "Test Now"}
              </button>
            </div>
          </div>
          <ScannerDisclaimer onAuthorised={setAuthorised} />
        </form>

        {state === "scanning" && (
          <div className="rounded-lg border border-blue/20 bg-blue/5 p-6 text-center space-y-2">
            <div className="h-8 w-8 border-4 border-blue/20 border-t-blue rounded-full animate-spin mx-auto" />
            <p className="text-sm text-muted-foreground">Checking SPF, DMARC, and DKIM records…</p>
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
            {/* Risk banner */}
            <div className={`rounded-xl border p-4 ${RISK_COLOURS[result.riskLevel] ?? "border-border"}`}>
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold capitalize">{result.riskLevel} Spoofing Risk — {result.outcome}</p>
                  <p className="text-xs mt-1 opacity-90">{result.riskSummary}</p>
                </div>
              </div>
            </div>

            {/* Email preview */}
            <div>
              <h3 className="text-sm font-semibold text-navy mb-3">Simulated Spoofed Email</h3>
              <SpoofPreview result={result} />
            </div>

            {/* Findings */}
            <div>
              <h3 className="text-sm font-semibold text-navy mb-3">Detailed Analysis</h3>
              <FindingsList findings={result.findings} showFilter />
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}

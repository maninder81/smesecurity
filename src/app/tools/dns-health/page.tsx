"use client";

import { useState } from "react";
import { Globe, AlertTriangle, CheckCircle2 } from "lucide-react";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { ScannerDisclaimer } from "@/components/tools/ScannerDisclaimer";
import { FindingsList } from "@/components/tools/FindingsList";
import { ScoreRing } from "@/components/tools/ScoreRing";
import type { DnsHealthResult } from "@/lib/tools/dns-health";

type ScanState = "idle" | "scanning" | "done" | "error";

export default function DnsHealthPage() {
  const [domain, setDomain] = useState("");
  const [authorised, setAuthorised] = useState(false);
  const [state, setState] = useState<ScanState>("idle");
  const [result, setResult] = useState<DnsHealthResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!authorised || !domain.trim()) return;

    setState("scanning");
    setResult(null);
    setErrorMsg("");

    try {
      const res = await fetch("/api/tools/dns-health", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domain.trim() }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Check failed" }));
        throw new Error((err as { error?: string }).error ?? "Check failed");
      }
      const data: DnsHealthResult = await res.json();
      setResult(data);
      setState("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "An error occurred");
      setState("error");
    }
  }

  return (
    <ToolLayout
      title="DNS Health Checker"
      description="Verify your DNS configuration: nameservers, MX records, SPF, DMARC, DNSSEC, and CAA records."
      whatItChecks="Checks NS record redundancy, MX record availability and failover, CAA certificate authority restriction, DNSSEC signing, SPF sender policy, and DMARC email authentication policy."
    >
      <div className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-navy" htmlFor="dns-domain">
              Domain
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="dns-domain"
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
                className="px-4 py-2 rounded-md bg-blue text-white text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue/90 transition-colors shrink-0"
              >
                {state === "scanning" ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Checking…
                  </span>
                ) : "Check DNS"}
              </button>
            </div>
          </div>
          <ScannerDisclaimer onAuthorised={setAuthorised} />
        </form>

        {state === "scanning" && (
          <div className="rounded-lg border border-blue/20 bg-blue/5 p-6 text-center space-y-2">
            <div className="h-8 w-8 border-4 border-blue/20 border-t-blue rounded-full animate-spin mx-auto" />
            <p className="text-sm text-muted-foreground">Querying DNS records…</p>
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
            {/* Score */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <ScoreRing
                  score={result.score}
                  grade={result.grade}
                  size={100}
                />
                <div className="flex-1 space-y-3">
                  <h2 className="text-lg font-bold text-navy">{result.domain}</h2>
                  {/* DNS record summary */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    {[
                      { label: "Nameservers", value: result.records.ns.length },
                      { label: "MX Records", value: result.records.mx.length },
                      { label: "CAA Records", value: result.records.caa.length },
                      { label: "DNSSEC", value: result.records.hasDnssec === null ? "?" : result.records.hasDnssec ? "✓" : "✗" },
                    ].map(({ label, value }) => (
                      <div key={label} className="rounded-md border border-border bg-muted/30 p-2 text-center">
                        <div className="font-bold text-navy">{value}</div>
                        <div className="text-muted-foreground">{label}</div>
                      </div>
                    ))}
                  </div>
                  {/* Email auth status */}
                  <div className="flex gap-3 text-xs">
                    {[
                      { label: "SPF", value: result.records.spf },
                      { label: "DMARC", value: result.records.dmarc },
                    ].map(({ label, value }) => (
                      <div key={label} className={`flex items-center gap-1 ${value ? "text-green" : "text-red"}`}>
                        {value
                          ? <CheckCircle2 className="h-3.5 w-3.5" />
                          : <AlertTriangle className="h-3.5 w-3.5" />}
                        {label} {value ? "configured" : "missing"}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <FindingsList findings={result.findings} showFilter />
          </div>
        )}
      </div>
    </ToolLayout>
  );
}

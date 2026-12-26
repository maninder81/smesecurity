"use client";

import { useState } from "react";
import { Search, AlertTriangle, CheckCircle2 } from "lucide-react";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { ScannerDisclaimer } from "@/components/tools/ScannerDisclaimer";
import { FindingsList } from "@/components/tools/FindingsList";
import type { DomainIntelResult } from "@/lib/tools/domain-intel";

type ScanState = "idle" | "scanning" | "done" | "error";

export default function DomainIntelPage() {
  const [domain, setDomain] = useState("");
  const [authorised, setAuthorised] = useState(false);
  const [state, setState] = useState<ScanState>("idle");
  const [result, setResult] = useState<DomainIntelResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!authorised || !domain.trim()) return;
    setState("scanning");
    setResult(null);
    setErrorMsg("");
    try {
      const res = await fetch("/api/tools/domain-intel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domain.trim() }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Check failed" }));
        throw new Error((err as { error?: string }).error ?? "Check failed");
      }
      const data: DomainIntelResult = await res.json();
      setResult(data);
      setState("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "An error occurred");
      setState("error");
    }
  }

  const formatDate = (d: string | null) =>
    d ? new Date(d).toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric" }) : "—";

  return (
    <ToolLayout
      title="Domain Intelligence Report"
      description="Comprehensive domain analysis: WHOIS registration, DNS records, subdomain discovery, SPF, and DMARC."
      whatItChecks="Fetches WHOIS/RDAP registration data (registrar, expiry, nameservers), DNS records (A, MX, NS, TXT), subdomain discovery via crt.sh certificate transparency logs, SPF and DMARC email authentication status."
    >
      <div className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-navy" htmlFor="di-domain">
              Domain
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="di-domain"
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
                    Analysing…
                  </span>
                ) : "Analyse"}
              </button>
            </div>
          </div>
          <ScannerDisclaimer onAuthorised={setAuthorised} />
        </form>

        {state === "scanning" && (
          <div className="rounded-lg border border-blue/20 bg-blue/5 p-6 text-center space-y-2">
            <div className="h-8 w-8 border-4 border-blue/20 border-t-blue rounded-full animate-spin mx-auto" />
            <p className="text-sm text-muted-foreground">Querying WHOIS, DNS, and certificate logs…</p>
            <p className="text-xs text-muted-foreground">This may take up to 30 seconds</p>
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
            {/* WHOIS Summary */}
            {result.whois && (
              <div className="rounded-xl border border-border bg-card p-4">
                <h3 className="text-sm font-semibold text-navy mb-3">Registration Details</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  {[
                    { label: "Registrar", value: result.whois.registrar ?? "—" },
                    { label: "Registered", value: formatDate(result.whois.registered) },
                    { label: "Expires", value: formatDate(result.whois.expires) },
                    { label: "Updated", value: formatDate(result.whois.updated) },
                  ].map(({ label, value }) => (
                    <div key={label} className="rounded border border-border bg-muted/30 p-2">
                      <div className="text-muted-foreground">{label}</div>
                      <div className="font-medium text-navy mt-0.5 truncate" title={value}>{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* DNS Records */}
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="text-sm font-semibold text-navy mb-3">DNS Records</h3>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                {[
                  { label: "A Records (IPv4)", values: result.dns.a },
                  { label: "NS Records", values: result.dns.ns },
                  { label: "MX Records", values: result.dns.mx },
                ].map(({ label, values }) => (
                  <div key={label}>
                    <div className="text-muted-foreground mb-1">{label}</div>
                    {values.length === 0 ? (
                      <span className="text-muted-foreground italic">None found</span>
                    ) : (
                      <div className="space-y-0.5">
                        {values.map((v) => (
                          <div key={v} className="font-mono text-navy">{v}</div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div>
                  <div className="text-muted-foreground mb-1">Email Authentication</div>
                  <div className="space-y-1">
                    {[
                      { label: "SPF", ok: result.hasSPF },
                      { label: "DMARC", ok: result.hasDMARC },
                    ].map(({ label, ok }) => (
                      <div key={label} className={`flex items-center gap-1 ${ok ? "text-green" : "text-red"}`}>
                        {ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                        {label}: {ok ? "Configured" : "Missing"}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Subdomains */}
            {!result.subdomainsChecked && (
              <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
                The subdomain lookup didn&apos;t respond in time, so subdomains aren&apos;t included. Try again later.
              </p>
            )}
            {result.subdomains.length > 0 && (
              <div className="rounded-xl border border-border bg-card p-4">
                <h3 className="text-sm font-semibold text-navy mb-3">
                  Subdomains ({result.subdomains.length} discovered via cert transparency)
                </h3>
                <div className="max-h-48 overflow-y-auto space-y-1">
                  {result.subdomains.map((s) => (
                    <div key={s.name} className="flex items-center justify-between text-xs py-1 border-b border-border last:border-0">
                      <span className="font-mono text-navy">{s.name}</span>
                      <span className={s.resolves ? "text-green" : "text-muted-foreground"}>
                        {s.resolves ? s.ip ?? "resolves" : "no DNS"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <FindingsList findings={result.findings} showFilter />
          </div>
        )}
      </div>
    </ToolLayout>
  );
}

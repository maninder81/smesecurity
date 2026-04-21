"use client";

import { useState } from "react";
import { Code, AlertTriangle, CheckCircle2 } from "lucide-react";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { ScannerDisclaimer } from "@/components/tools/ScannerDisclaimer";
import { FindingsList } from "@/components/tools/FindingsList";
import { ScoreRing } from "@/components/tools/ScoreRing";
import type { WPScanResult } from "@/lib/tools/wordpress-scanner";

type ScanState = "idle" | "scanning" | "done" | "error";

export default function WordPressScannerPage() {
  const [target, setTarget] = useState("");
  const [authorised, setAuthorised] = useState(false);
  const [state, setState] = useState<ScanState>("idle");
  const [result, setResult] = useState<WPScanResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!authorised || !target.trim()) return;

    setState("scanning");
    setResult(null);
    setErrorMsg("");

    try {
      const res = await fetch("/api/tools/wordpress-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target: target.trim() }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Scan failed" }));
        throw new Error((err as { error?: string }).error ?? "Scan failed");
      }
      const data: WPScanResult = await res.json();
      setResult(data);
      setState("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "An error occurred");
      setState("error");
    }
  }

  return (
    <ToolLayout
      title="WordPress Security Scanner"
      description="Detect WordPress installations and audit for common security vulnerabilities: plugins, version disclosure, XML-RPC, and more."
      whatItChecks="Detects WordPress via wp-login.php and wp-content paths. Checks for version disclosure in meta tags, XML-RPC exposure, debug.log exposure, user enumeration via REST API and author redirects, login page accessibility, and probes 30 common plugin paths."
    >
      <div className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-navy" htmlFor="wp-target">
              WordPress Site URL
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Code className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="wp-target"
                  type="text"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-blue/30"
                  disabled={state === "scanning"}
                />
              </div>
              <button
                type="submit"
                disabled={!authorised || !target.trim() || state === "scanning"}
                className="px-4 py-2 rounded-md bg-blue text-white text-sm font-medium disabled:opacity-50 hover:bg-blue/90 transition-colors shrink-0"
              >
                {state === "scanning" ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Scanning…
                  </span>
                ) : "Scan"}
              </button>
            </div>
          </div>
          <ScannerDisclaimer onAuthorised={setAuthorised} />
        </form>

        {state === "scanning" && (
          <div className="rounded-lg border border-blue/20 bg-blue/5 p-6 text-center space-y-2">
            <div className="h-8 w-8 border-4 border-blue/20 border-t-blue rounded-full animate-spin mx-auto" />
            <p className="text-sm text-muted-foreground">Detecting WordPress and checking plugins…</p>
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
            {/* WordPress detection status */}
            {!result.isWordPress ? (
              <div className="rounded-lg border border-border bg-muted/30 p-4 flex gap-3">
                <CheckCircle2 className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-navy">WordPress not detected</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    No WordPress signatures were found at this URL. Try the root domain if scanning a subdirectory.
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <ScoreRing
                    score={result.score}
                    grade={result.grade}
                    size={100}
                  />
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-blue" />
                      <span className="text-sm font-semibold text-navy">WordPress Detected</span>
                    </div>
                    {result.version && (
                      <p className="text-xs text-muted-foreground">Version: {result.version}</p>
                    )}
                    {result.plugins.length > 0 && (
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">{result.plugins.length} plugin(s) detected:</p>
                        <div className="flex flex-wrap gap-1.5">
                          {result.plugins.map((p) => (
                            <span
                              key={p.slug}
                              className="text-xs px-2 py-0.5 rounded-full bg-blue/10 text-blue border border-blue/20"
                            >
                              {p.slug}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {result.isWordPress && (
              <FindingsList findings={result.findings} showFilter />
            )}
          </div>
        )}
      </div>
    </ToolLayout>
  );
}

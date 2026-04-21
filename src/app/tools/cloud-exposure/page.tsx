"use client";

import { useState } from "react";
import { Cloud, AlertTriangle } from "lucide-react";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { ScannerDisclaimer } from "@/components/tools/ScannerDisclaimer";
import { FindingsList } from "@/components/tools/FindingsList";
import { ScoreRing } from "@/components/tools/ScoreRing";
import type { CloudScanResult } from "@/lib/tools/cloud-exposure";

type ScanState = "idle" | "scanning" | "done" | "error";

export default function CloudExposurePage() {
  const [domain, setDomain] = useState("");
  const [company, setCompany] = useState("");
  const [authorised, setAuthorised] = useState(false);
  const [state, setState] = useState<ScanState>("idle");
  const [result, setResult] = useState<CloudScanResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!authorised || !domain.trim() || !company.trim()) return;
    setState("scanning");
    setResult(null);
    setErrorMsg("");
    try {
      const res = await fetch("/api/tools/cloud-exposure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domain.trim(), company: company.trim() }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Scan failed" }));
        throw new Error((err as { error?: string }).error ?? "Scan failed");
      }
      const data: CloudScanResult = await res.json();
      setResult(data);
      setState("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "An error occurred");
      setState("error");
    }
  }

  return (
    <ToolLayout
      title="Cloud Exposure Scanner"
      description="Check for publicly accessible S3 buckets, Google Cloud Storage, and Azure Blob Storage using common naming patterns."
      whatItChecks="Generates up to 30 bucket name variations from your domain and company name, then checks each against AWS S3, Google Cloud Storage, and Azure Blob Storage for public read access. Sequential checks with delays to avoid false positives."
    >
      <div className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-2">
              <label className="text-sm font-medium text-navy" htmlFor="cloud-domain">
                Domain
              </label>
              <input
                id="cloud-domain"
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="example.com"
                className="w-full px-3 py-2 text-sm rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-blue/30"
                disabled={state === "scanning"}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-navy" htmlFor="cloud-company">
                Company Name
              </label>
              <input
                id="cloud-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Corp"
                className="w-full px-3 py-2 text-sm rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-blue/30"
                disabled={state === "scanning"}
              />
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            We generate common bucket name variations from your domain and company name, then check if any are publicly accessible across major cloud providers.
          </p>

          <ScannerDisclaimer onAuthorised={setAuthorised} />

          <button
            type="submit"
            disabled={!authorised || !domain.trim() || !company.trim() || state === "scanning"}
            className="w-full sm:w-auto px-6 py-2 rounded-md bg-blue text-white text-sm font-medium disabled:opacity-50 hover:bg-blue/90 transition-colors"
          >
            {state === "scanning" ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Scanning cloud providers…
              </span>
            ) : "Scan for Exposed Buckets"}
          </button>
        </form>

        {state === "scanning" && (
          <div className="rounded-lg border border-blue/20 bg-blue/5 p-6 text-center space-y-2">
            <div className="h-8 w-8 border-4 border-blue/20 border-t-blue rounded-full animate-spin mx-auto" />
            <p className="text-sm text-muted-foreground">Checking AWS S3, Google Cloud Storage, and Azure Blob Storage…</p>
            <p className="text-xs text-muted-foreground">This can take up to 60 seconds</p>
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
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <ScoreRing
                  score={result.score}
                  grade={result.grade}
                  size={100}
                />
                <div className="flex-1">
                  <h2 className="text-sm font-bold text-navy">{result.company} — {result.domain}</h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    {result.exposedBuckets.length === 0
                      ? "No publicly accessible cloud buckets found"
                      : `${result.exposedBuckets.length} publicly accessible bucket${result.exposedBuckets.length > 1 ? "s" : ""} detected!`
                    }
                  </p>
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

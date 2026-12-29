"use client";

import { useState, useEffect, useCallback } from "react";
import { GitMerge, RefreshCw, ArrowRight, AlertCircle, CheckCircle, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { cn } from "@/lib/utils";

// ── Types ─────────────────────────────────────────────────────────

interface SourceItem {
  idx: number;
  name: string;
  short_source: string;
  geo: string;
  flag: string;
  category: string;
  control_count: number;
  has_strm: boolean;
  has_crosswalk: boolean;
}

interface MappingRow {
  fde_id: string;
  fde_name: string;
  scf_id: string;
  relationship: string;
  strength: number | null;
  covered_by_target: boolean | null;
}

interface GapResult {
  from_name: string;
  to_name: string;
  available: boolean;
  message?: string;
  mappings: MappingRow[];
  summary: Record<string, number>;
  coverage_pct: number | null;
  covered_count: number;
  applicable_count: number;
}

// ── Constants ─────────────────────────────────────────────────────

const REL_LABELS: Record<string, { label: string; colour: string; icon: React.ComponentType<{ className?: string }> }> = {
  equivalent:     { label: "Equal",      colour: "bg-green/10 text-green-700 border-green/20",     icon: CheckCircle },
  subset_of:      { label: "Subset of",       colour: "bg-blue/10 text-blue border-blue/20",            icon: ArrowRight },
  superset_of:    { label: "Superset of",     colour: "bg-purple-100 text-purple-700 border-purple-200", icon: ArrowRight },
  intersects:     { label: "Intersects with",      colour: "bg-amber-50 text-amber-700 border-amber-200",    icon: GitMerge },
  no_relationship:{ label: "No relationship",     colour: "bg-muted text-muted-foreground border-border",   icon: Minus },
};

const REL_ORDER = ["equivalent", "subset_of", "superset_of", "intersects", "no_relationship"];

export default function CrosswalkPage() {
  const { isLoading, isDemo } = useGrcAuth();
  const [sources, setSources] = useState<SourceItem[]>([]);
  const [fromIdx, setFromIdx] = useState<string>("");
  const [toIdx, setToIdx] = useState<string>("");
  const [relFilter, setRelFilter] = useState<string>("all");
  const [result, setResult] = useState<GapResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 50;

  useEffect(() => {
    fetch("/api/grc/scf/sources")
      .then((r) => r.json())
      .then((d) => setSources((d.sources ?? []).filter((s: SourceItem) => s.has_strm || s.has_crosswalk)));
  }, []);

  const runAnalysis = useCallback(async () => {
    if (!fromIdx || !toIdx || fromIdx === toIdx) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setPage(0);
    try {
      const res = await fetch(`/api/grc/gap-analysis?from=${fromIdx}&to=${toIdx}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Analysis failed");
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [fromIdx, toIdx]);

  if (isLoading) return null;

  const strmSources = sources.filter((s) => s.has_crosswalk);
  const filteredMappings = result
    ? result.mappings.filter((m) => relFilter === "all" || m.relationship === relFilter)
    : [];
  const pageCount = Math.ceil(filteredMappings.length / PAGE_SIZE);
  const pagedMappings = filteredMappings.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <div>
      {isDemo && <DemoBanner />}
      <GrcPageHeader
        title="Framework Crosswalk"
        description="See how requirements from one framework map to another using SCF STRM relationships."
      />

      {/* Selector */}
      <Card className="mb-6">
        <CardContent className="p-5">
          <div className="flex flex-wrap items-end gap-4">
            <div className="space-y-1.5 flex-1 min-w-48">
              <label className="text-xs font-medium text-muted-foreground uppercase">Source Framework</label>
              <select
                value={fromIdx}
                onChange={(e) => setFromIdx(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">Select framework…</option>
                {strmSources.map((s) => (
                  <option key={s.idx} value={s.idx}>
                    {s.flag} {s.name}
                  </option>
                ))}
              </select>
            </div>

            <ArrowRight className="h-5 w-5 text-muted-foreground mb-2 shrink-0" />

            <div className="space-y-1.5 flex-1 min-w-48">
              <label className="text-xs font-medium text-muted-foreground uppercase">Target Framework</label>
              <select
                value={toIdx}
                onChange={(e) => setToIdx(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">Select framework…</option>
                {sources.map((s) => (
                  <option key={s.idx} value={s.idx} disabled={String(s.idx) === fromIdx}>
                    {s.flag} {s.name}
                  </option>
                ))}
              </select>
            </div>

            <Button
              onClick={runAnalysis}
              disabled={loading || !fromIdx || !toIdx || fromIdx === toIdx}
              className="bg-blue hover:bg-blue/90 mb-0.5"
            >
              {loading ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <GitMerge className="mr-2 h-4 w-4" />}
              {loading ? "Analysing…" : "Analyse Crosswalk"}
            </Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            {strmSources.length} frameworks can be compared.
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Includes{" "}
            <a href="https://securecontrolsframework.com" target="_blank" rel="noopener noreferrer" className="text-blue underline underline-offset-2">
              Secure Controls Framework® (SCF)
            </a>{" "}
            2025.4 content, © Secure Controls Framework Council, LLC, used under the{" "}
            <a href="https://creativecommons.org/licenses/by-nd/4.0/legalcode.en" target="_blank" rel="noopener noreferrer" className="text-blue underline underline-offset-2">
              Creative Commons Attribution-NoDerivatives 4.0 licence
            </a>
            . The mappings are shown as published. The percentage is our own count of requirements that
            share at least one SCF control with the target. It is not an SCF score or a compliance result.
          </p>
          {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        </CardContent>
      </Card>

      {result && (
        <>
          {/* Coverage Summary */}
          <div className="mb-6 grid gap-4 sm:grid-cols-4">
            <Card className="sm:col-span-4">
              <CardContent className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-navy">
                      <span className="font-bold">{result.from_name.substring(0, 50)}</span>
                      <span className="text-muted-foreground mx-2">→</span>
                      <span className="font-bold">{result.to_name.substring(0, 50)}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {result.summary.total ?? 0} total mappings
                    </p>
                  </div>
                  {result.coverage_pct !== null && (
                    <div className="text-right">
                      <p className="text-3xl font-bold text-navy">{result.coverage_pct}%</p>
                      <p className="text-xs text-muted-foreground">
                        {result.covered_count}/{result.applicable_count} requirements share a control
                      </p>
                    </div>
                  )}
                </div>

                {/* Progress bar */}
                {result.coverage_pct !== null && (
                  <div className="mt-3 h-2.5 rounded-full bg-muted overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        result.coverage_pct >= 80 ? "bg-green" :
                        result.coverage_pct >= 60 ? "bg-blue" :
                        result.coverage_pct >= 40 ? "bg-amber-500" : "bg-red-500"
                      )}
                      style={{ width: `${result.coverage_pct}%` }}
                    />
                  </div>
                )}

                {/* Rel breakdown pills */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {REL_ORDER.map((rel) => {
                    const count = result.summary[rel] ?? 0;
                    if (!count) return null;
                    const meta = REL_LABELS[rel];
                    return (
                      <span key={rel} className={cn("rounded-full border px-2.5 py-0.5 text-xs font-medium", meta.colour)}>
                        {meta.label}: {count}
                      </span>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filter */}
          {result.available && (
            <div className="mb-4 flex flex-wrap gap-2">
              {["all", ...REL_ORDER].map((rel) => (
                <button
                  key={rel}
                  onClick={() => { setRelFilter(rel); setPage(0); }}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                    relFilter === rel
                      ? "bg-navy text-white border-navy"
                      : "border-border text-muted-foreground hover:border-blue/40"
                  )}
                >
                  {rel === "all" ? `All (${result.summary.total ?? 0})` : `${REL_LABELS[rel]?.label} (${result.summary[rel] ?? 0})`}
                </button>
              ))}
            </div>
          )}

          {/* Mappings table */}
          {result.available ? (
            <>
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="border-b bg-muted/30">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Requirement</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">SCF Control</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Relationship</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Strength</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {pagedMappings.map((m, i) => {
                          const meta = REL_LABELS[m.relationship];
                          const Icon = meta?.icon ?? Minus;
                          return (
                            <tr key={i} className="hover:bg-muted/20">
                              <td className="px-4 py-3">
                                <span className="font-mono text-xs text-muted-foreground">{m.fde_id}</span>
                                <p className="text-xs text-navy mt-0.5">{m.fde_name}</p>
                              </td>
                              <td className="px-4 py-3 font-mono text-xs font-medium text-navy">{m.scf_id}</td>
                              <td className="px-4 py-3">
                                <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium", meta?.colour ?? "")}>
                                  <Icon className="h-3 w-3" />
                                  {meta?.label ?? m.relationship}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                {m.strength !== null && (
                                  <div className="flex items-center gap-1.5">
                                    <div className="h-1.5 w-16 rounded-full bg-muted">
                                      <div
                                        className="h-full rounded-full bg-blue"
                                        style={{ width: `${(m.strength / 10) * 100}%` }}
                                      />
                                    </div>
                                    <span className="text-xs text-muted-foreground">{m.strength}/10</span>
                                  </div>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Pagination */}
              {pageCount > 1 && (
                <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                  <span>Showing {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, filteredMappings.length)} of {filteredMappings.length}</span>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setPage(p => p - 1)} disabled={page === 0}>Previous</Button>
                    <Button variant="outline" size="sm" onClick={() => setPage(p => p + 1)} disabled={page >= pageCount - 1}>Next</Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <Card>
              <CardContent className="flex items-center gap-3 p-6">
                <AlertCircle className="h-5 w-5 text-amber-500 shrink-0" />
                <p className="text-sm text-muted-foreground">{result.message}</p>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {!result && !loading && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <GitMerge className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">Framework Crosswalk</h3>
            <p className="text-sm text-muted-foreground max-w-md">
              Select two frameworks above to see how their requirements relate using the SCF STRM
              (Set Theory Relationship Mapping). Understand overlap, gaps, and coverage between any
              two standards of the mapped frameworks.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

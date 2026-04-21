"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Loader2, BookOpen, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { ALL_FRAMEWORKS } from "@/lib/grc/frameworks";
import { activateFramework } from "@/lib/grc/demo-store";

// ── Types ──────────────────────────────────────────────────────────────────

interface ScfControlItem {
  id: string;
  domain: string;
  name: string;
  desc: string | null;
  cadence: string | null;
  guidance_xs: string | null;
  guidance_s: string | null;
  guidance_m: string | null;
  question: string | null;
  weight: number | null;
}

interface DomainGroup {
  abbrev: string;
  name: string;
  controls: ScfControlItem[];
}

interface SourceDetail {
  idx: number;
  slug: string;
  name: string;
  geo: string;
  region: string;
  flag: string;
  category: string;
  control_count: number;
  url: string | null;
  full_name: string;
}

interface ApiResponse {
  source: SourceDetail;
  total_controls: number;
  domains: DomainGroup[];
}

const CATEGORY_LABELS: Record<string, string> = {
  best_practice: "Best Practice",
  regulatory: "Regulatory",
  certification: "Certification",
  insurance: "Insurance",
  other: "Other",
};

const CATEGORY_COLOURS: Record<string, string> = {
  best_practice: "bg-blue/10 text-blue border-blue/20",
  regulatory: "bg-amber/10 text-amber-700 border-amber-200",
  certification: "bg-green/10 text-green-700 border-green-200",
  insurance: "bg-purple-100 text-purple-700 border-purple-200",
  other: "bg-muted text-muted-foreground border-border",
};

// Map SCF domain abbrev → emoji for visual variety
const DOMAIN_ICONS: Record<string, string> = {
  GOV: "🏛️", AAT: "🤖", AST: "📦", BCD: "🔄", CAP: "📊",
  CHG: "🔧", CLD: "☁️", CPL: "⚖️", CFG: "⚙️", MON: "👁️",
  CRY: "🔐", DCH: "🗂️", EMB: "💡", END: "💻", HRS: "👥",
  IAC: "🔑", IRO: "🚨", IAO: "ℹ️", MNT: "🔩", MDM: "📱",
  NET: "🌐", PES: "🏢", PRI: "🛡️", PRM: "📋", RSK: "⚠️",
  SEA: "🏗️", OPS: "⚡", SAT: "🎓", TDA: "🛒", TPM: "🤝",
  THR: "🎯", VPM: "🔍", WEB: "🌍",
};

export default function ScfFrameworkDetailPage() {
  const params = useParams();
  const sourceId = params["source-id"] as string;
  const { isDemo, org } = useGrcAuth();

  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedDomain, setExpandedDomain] = useState<string | null>(null);
  const [selectedControl, setSelectedControl] = useState<ScfControlItem | null>(null);

  useEffect(() => {
    if (!sourceId) return;
    setLoading(true);
    fetch(`/api/grc/scf/controls?source_idx=${sourceId}`)
      .then((r) => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      })
      .then((d: ApiResponse) => {
        setData(d);
        // Auto-expand first domain
        if (d.domains?.[0]) setExpandedDomain(d.domains[0].abbrev);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }, [sourceId]);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-blue" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">Framework not found.</p>
        <Link
          href="/grc/frameworks/marketplace"
          className="mt-4 inline-flex items-center text-sm text-blue hover:underline"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Back to Framework Library
        </Link>
      </div>
    );
  }

  const { source, total_controls, domains } = data;
  const catCls = CATEGORY_COLOURS[source.category] ?? CATEGORY_COLOURS.other;
  const catLabel = CATEGORY_LABELS[source.category] ?? source.category;

  return (
    <div>
      {isDemo && <DemoBanner />}

      <Link
        href="/grc/frameworks/marketplace"
        className="mb-4 inline-flex items-center text-sm text-muted-foreground hover:text-navy"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to Framework Library
      </Link>

      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{source.flag}</span>
            <span
              className={`rounded-full border px-2 py-0.5 text-xs font-medium ${catCls}`}
            >
              {catLabel}
            </span>
          </div>
          <h1 className="text-xl font-bold text-navy leading-tight mb-1">
            {source.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {source.geo} · {total_controls} controls across {domains.length} security domains
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {source.url && (
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-sm text-muted-foreground hover:text-navy hover:border-navy/40 transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              Official Source
            </a>
          )}
        </div>
      </div>

      {/* SCF Attribution */}
      <div className="mb-6 rounded-lg border border-muted bg-muted/30 px-4 py-3">
        <p className="text-xs text-muted-foreground">
          <strong className="text-navy">Powered by SCF 2025.4</strong> — Controls mapped via the Secure Controls Framework by{" "}
          <a href="https://securecontrolsframework.com" target="_blank" rel="noopener noreferrer" className="text-blue underline-offset-2 hover:underline">
            ComplianceForge
          </a>
          {" "}(CC BY-ND 4.0). This view shows parent controls only.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Domain list (left) */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-navy mb-3 flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Security Domains ({domains.length})
          </h3>
          {domains.map((domain) => (
            <button
              key={domain.abbrev}
              onClick={() =>
                setExpandedDomain(
                  expandedDomain === domain.abbrev ? null : domain.abbrev
                )
              }
              className={`w-full text-left rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                expandedDomain === domain.abbrev
                  ? "border-blue/50 bg-blue/5 text-navy"
                  : "border-transparent bg-muted/50 text-muted-foreground hover:bg-muted"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="text-base leading-none">
                    {DOMAIN_ICONS[domain.abbrev] ?? "🔒"}
                  </span>
                  <span className="font-medium">{domain.abbrev}</span>
                  <span className="truncate text-xs">{domain.name}</span>
                </span>
                <span className="ml-2 shrink-0 rounded-full bg-background px-1.5 py-0.5 text-xs font-mono border">
                  {domain.controls.length}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Controls for selected domain (right) */}
        <div className="lg:col-span-2">
          {expandedDomain ? (
            (() => {
              const domain = domains.find((d) => d.abbrev === expandedDomain);
              if (!domain) return null;
              return (
                <div>
                  <h3 className="text-base font-semibold text-navy mb-4 flex items-center gap-2">
                    <span className="text-xl">{DOMAIN_ICONS[domain.abbrev] ?? "🔒"}</span>
                    {domain.name}
                    <span className="ml-auto text-xs font-normal text-muted-foreground">
                      {domain.controls.length} controls
                    </span>
                  </h3>
                  <div className="space-y-2">
                    {domain.controls.map((ctrl) => (
                      <Card
                        key={ctrl.id}
                        className={`cursor-pointer transition-shadow hover:shadow-sm ${
                          selectedControl?.id === ctrl.id
                            ? "border-blue/50 ring-1 ring-blue/20"
                            : ""
                        }`}
                        onClick={() =>
                          setSelectedControl(
                            selectedControl?.id === ctrl.id ? null : ctrl
                          )
                        }
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <span className="shrink-0 rounded bg-muted px-2 py-0.5 text-xs font-mono text-muted-foreground">
                              {ctrl.id}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-navy leading-snug">
                                {ctrl.name}
                              </p>
                              {ctrl.weight !== null && (
                                <div className="mt-1 flex items-center gap-1">
                                  {Array.from({ length: 10 }).map((_, i) => (
                                    <div
                                      key={i}
                                      className={`h-1 w-3 rounded-full ${
                                        i < (ctrl.weight ?? 0)
                                          ? "bg-blue"
                                          : "bg-muted"
                                      }`}
                                    />
                                  ))}
                                  <span className="ml-1 text-xs text-muted-foreground">
                                    Priority {ctrl.weight}/10
                                  </span>
                                </div>
                              )}

                              {/* Expanded detail */}
                              {selectedControl?.id === ctrl.id && (
                                <div className="mt-3 space-y-3 border-t pt-3">
                                  {ctrl.desc && (
                                    <div>
                                      <p className="text-xs font-medium text-navy mb-1">
                                        Description
                                      </p>
                                      <p className="text-xs text-muted-foreground leading-relaxed">
                                        {ctrl.desc}
                                      </p>
                                    </div>
                                  )}
                                  {ctrl.guidance_s && (
                                    <div>
                                      <p className="text-xs font-medium text-navy mb-1">
                                        📋 SME Guidance (10-49 staff)
                                      </p>
                                      <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-line">
                                        {ctrl.guidance_s}
                                      </p>
                                    </div>
                                  )}
                                  {!ctrl.guidance_s && ctrl.guidance_xs && (
                                    <div>
                                      <p className="text-xs font-medium text-navy mb-1">
                                        📋 SME Guidance (&lt;10 staff)
                                      </p>
                                      <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-line">
                                        {ctrl.guidance_xs}
                                      </p>
                                    </div>
                                  )}
                                  {ctrl.question && (
                                    <div className="rounded-lg bg-blue/5 border border-blue/20 p-3">
                                      <p className="text-xs font-medium text-blue mb-1">
                                        💬 Assessment Question
                                      </p>
                                      <p className="text-xs text-navy">
                                        {ctrl.question}
                                      </p>
                                    </div>
                                  )}
                                  {ctrl.cadence && (
                                    <p className="text-xs text-muted-foreground">
                                      <strong>Review Cadence:</strong>{" "}
                                      {ctrl.cadence}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="rounded-lg border border-dashed py-16 text-center">
              <BookOpen className="mx-auto h-10 w-10 text-muted-foreground/40 mb-3" />
              <p className="text-sm text-muted-foreground">
                Select a security domain on the left to explore controls
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

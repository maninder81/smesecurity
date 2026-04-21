"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Search, Globe, Filter, ExternalLink, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { useGrcAuth } from "@/lib/grc/auth-context";

// ── Types ──────────────────────────────────────────────────────────────

interface SourceListItem {
  idx: number;
  slug: string;
  name: string;
  short_source: string;
  geo: string;
  region: string;
  flag: string;
  category: string;
  control_count: number;
  has_strm: boolean;
  url: string | null;
}

// ── Helpers ─────────────────────────────────────────────────────────────

const GEO_OPTIONS = ["All", "General", "US", "EMEA", "APAC", "Americas"];
const CATEGORY_OPTIONS = [
  "All",
  "best_practice",
  "regulatory",
  "certification",
  "insurance",
];
const CATEGORY_LABELS: Record<string, string> = {
  best_practice: "Best Practice",
  regulatory: "Regulatory",
  certification: "Certification",
  insurance: "Insurance",
};
const CATEGORY_COLOURS: Record<string, string> = {
  best_practice: "bg-blue/10 text-blue",
  regulatory: "bg-amber/10 text-amber-700",
  certification: "bg-green/10 text-green-700",
  insurance: "bg-purple-100 text-purple-700",
  other: "bg-muted text-muted-foreground",
};

function categoryBadge(cat: string) {
  const cls = CATEGORY_COLOURS[cat] ?? CATEGORY_COLOURS.other;
  const label = CATEGORY_LABELS[cat] ?? cat;
  return (
    <span
      className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${cls}`}
    >
      {label}
    </span>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────

export default function FrameworkMarketplacePage() {
  const { isDemo } = useGrcAuth();
  const [sources, setSources] = useState<SourceListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [geoFilter, setGeoFilter] = useState("All");
  const [catFilter, setCatFilter] = useState("All");

  useEffect(() => {
    fetch("/api/grc/scf/sources")
      .then((r) => r.json())
      .then((data) => {
        setSources(data.sources ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let list = sources;

    if (geoFilter !== "All") {
      list = list.filter((s) => s.geo === geoFilter);
    }
    if (catFilter !== "All") {
      list = list.filter((s) => s.category === catFilter);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.short_source.toLowerCase().includes(q) ||
          s.geo.toLowerCase().includes(q)
      );
    }

    return list;
  }, [sources, query, geoFilter, catFilter]);

  // Count by geo for tabs
  const geoCounts = useMemo(() => {
    const counts: Record<string, number> = { All: sources.length };
    for (const s of sources) {
      counts[s.geo] = (counts[s.geo] ?? 0) + 1;
    }
    return counts;
  }, [sources]);

  return (
    <div>
      {isDemo && <DemoBanner />}

      <Link
        href="/grc/frameworks"
        className="mb-4 inline-flex items-center text-sm text-muted-foreground hover:text-navy"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to My Frameworks
      </Link>

      <GrcPageHeader
        title="SCF Framework Library"
        description={`Browse all ${sources.length} authoritative sources in the Secure Controls Framework 2025.4 — laws, regulations, and standards from around the world.`}
      />

      {/* Attribution */}
      <div className="mb-6 rounded-lg border border-blue/20 bg-blue/5 px-4 py-3 flex items-start gap-3">
        <Globe className="h-4 w-4 text-blue shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          <strong className="text-navy">Powered by the Secure Controls Framework (SCF) 2025.4</strong>
          {" "}— open-source, published under Creative Commons BY-ND 4.0 by{" "}
          <a
            href="https://securecontrolsframework.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue underline-offset-2 hover:underline"
          >
            ComplianceForge
          </a>
          . The SCF maps 1,450+ controls across 261 authoritative sources.
        </p>
      </div>

      {/* Search + Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search frameworks, standards, laws…"
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c === "All" ? "All Types" : (CATEGORY_LABELS[c] ?? c)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Geography tabs */}
      <div className="mb-5 flex flex-wrap gap-2">
        {GEO_OPTIONS.map((g) => (
          <button
            key={g}
            onClick={() => setGeoFilter(g)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              geoFilter === g
                ? "bg-blue text-white"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {g}
            {geoCounts[g] !== undefined && (
              <span className="ml-1 opacity-70">({geoCounts[g]})</span>
            )}
          </button>
        ))}
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-blue" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-lg border py-12 text-center text-muted-foreground">
          <p>No frameworks match your search.</p>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-muted-foreground">
            Showing {filtered.length} of {sources.length} frameworks
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((src) => (
              <Card
                key={src.idx}
                className="group transition-shadow hover:shadow-md"
              >
                <CardContent className="p-4 flex flex-col h-full">
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-lg leading-none">{src.flag}</span>
                    {categoryBadge(src.category)}
                  </div>

                  {/* Name */}
                  <h4 className="text-sm font-semibold text-navy leading-snug mb-1 flex-1 line-clamp-3">
                    {src.name}
                  </h4>

                  {/* Source + geo */}
                  <p className="text-xs text-muted-foreground mb-3">
                    {src.short_source} · {src.geo}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-between mt-auto pt-2 border-t">
                    <span className="text-xs text-muted-foreground">
                      {src.control_count} controls
                    </span>
                    <div className="flex items-center gap-2">
                      {src.has_strm && (
                        <span className="text-xs bg-green/10 text-green-700 rounded px-1.5 py-0.5">
                          STRM
                        </span>
                      )}
                      <Link
                        href={`/grc/frameworks/scf/${src.idx}`}
                        className="text-xs text-blue hover:underline font-medium"
                      >
                        View controls →
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

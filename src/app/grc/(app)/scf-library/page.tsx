"use client";

import { useEffect, useState } from "react";
import { Database, Search, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { useGrcAuth } from "@/lib/grc/auth-context";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface SourceItem {
  idx: number;
  name: string;
  full_name: string;
  short_source: string;
  geo: string;
  flag: string;
  category: string;
  control_count: number;
  has_strm: boolean;
  url: string | null;
}

const CATEGORY_COLOUR: Record<string, string> = {
  "International": "bg-blue/10 text-blue",
  "US Federal": "bg-red-50 text-red-700",
  "US State": "bg-orange-50 text-orange-700",
  "EU": "bg-indigo-50 text-indigo-700",
  "Industry": "bg-purple-50 text-purple-700",
  "Australia": "bg-green/10 text-green-700",
  "UK": "bg-sky-50 text-sky-700",
};

export default function ScfLibraryPage() {
  const { isLoading, isDemo } = useGrcAuth();
  const [sources, setSources] = useState<SourceItem[]>([]);
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetch("/api/grc/scf/sources")
      .then((r) => r.json())
      .then((d) => { setSources(d.sources ?? []); setFetching(false); })
      .catch(() => setFetching(false));
  }, []);

  if (isLoading) return null;

  const categories = Array.from(new Set(sources.map((s) => s.category))).sort();

  const filtered = sources.filter((s) => {
    const matchQuery = !query || s.name.toLowerCase().includes(query.toLowerCase()) || s.full_name.toLowerCase().includes(query.toLowerCase());
    const matchCat = categoryFilter === "all" || s.category === categoryFilter;
    return matchQuery && matchCat;
  });

  return (
    <div>
      {isDemo && <DemoBanner />}
      <GrcPageHeader
        title="SCF Control Library"
        description="Browse 261 frameworks and 1,450+ controls from the Secure Controls Framework 2025.4 dataset."
      />

      {/* Search + filter */}
      <div className="mb-6 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search frameworks…"
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["all", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors capitalize",
                categoryFilter === cat ? "bg-navy text-white border-navy" : "border-border text-muted-foreground"
              )}
            >
              {cat === "all" ? `All (${sources.length})` : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      {!fetching && (
        <div className="mb-6 grid grid-cols-3 gap-4">
          <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-navy">{sources.length}</p><p className="text-xs text-muted-foreground">Frameworks</p></CardContent></Card>
          <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-navy">{sources.reduce((a, s) => a + s.control_count, 0).toLocaleString()}</p><p className="text-xs text-muted-foreground">Total Controls</p></CardContent></Card>
          <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-navy">{sources.filter((s) => s.has_strm).length}</p><p className="text-xs text-muted-foreground">With Crosswalk Data</p></CardContent></Card>
        </div>
      )}

      {/* Framework grid */}
      {fetching ? (
        <div className="flex items-center justify-center py-16 text-muted-foreground text-sm">Loading library…</div>
      ) : filtered.length === 0 ? (
        <Card><CardContent className="flex flex-col items-center py-12 text-center"><Database className="h-12 w-12 text-muted-foreground/30 mb-3" /><p className="text-sm text-muted-foreground">No frameworks match your search.</p></CardContent></Card>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <Card key={s.idx} className="hover:border-blue/30 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-base">{s.flag}</span>
                    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", CATEGORY_COLOUR[s.category] ?? "bg-muted text-muted-foreground")}>
                      {s.category}
                    </span>
                    {s.has_strm && (
                      <span className="rounded-full bg-blue/10 text-blue px-2 py-0.5 text-xs font-medium">Crosswalk</span>
                    )}
                  </div>
                </div>
                <p className="font-semibold text-navy text-sm leading-snug">{s.name}</p>
                {s.full_name !== s.name && (
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{s.full_name}</p>
                )}
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{s.control_count} controls</span>
                  <div className="flex items-center gap-2">
                    {s.url && (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue hover:underline text-xs inline-flex items-center gap-1">
                        Ref <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <Link
                      href={`/grc/frameworks/scf/${s.idx}`}
                      className="text-blue hover:underline text-xs"
                    >
                      Browse →
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, ListChecks, AlertTriangle, ClipboardList, Siren, Building2, X } from "lucide-react";
import { getControlInstances, getRisks, getTasks, getIncidents, getVendors } from "@/lib/grc/demo-store";
import { cn } from "@/lib/utils";

interface SearchResult {
  id: string;
  type: "control" | "risk" | "task" | "incident" | "vendor";
  label: string;
  sub: string;
  href: string;
}

const TYPE_META = {
  control:  { icon: ListChecks,   colour: "text-blue",   label: "Control" },
  risk:     { icon: AlertTriangle, colour: "text-amber",  label: "Risk" },
  task:     { icon: ClipboardList, colour: "text-purple-600", label: "Task" },
  incident: { icon: Siren,         colour: "text-red",    label: "Incident" },
  vendor:   { icon: Building2,     colour: "text-green",  label: "Vendor" },
};

function buildIndex(): SearchResult[] {
  const results: SearchResult[] = [];
  getControlInstances().forEach((c) =>
    results.push({ id: c.id, type: "control", label: c.title, sub: c.code, href: `/grc/controls/${c.id}` })
  );
  getRisks().forEach((r) =>
    results.push({ id: r.id, type: "risk", label: r.title, sub: r.category, href: `/grc/risks` })
  );
  getTasks().forEach((t) =>
    results.push({ id: t.id, type: "task", label: t.title, sub: t.priority, href: `/grc/tasks` })
  );
  getIncidents().forEach((i) =>
    results.push({ id: i.id, type: "incident", label: i.title, sub: i.severity, href: `/grc/incidents` })
  );
  getVendors().forEach((v) =>
    results.push({ id: v.id, type: "vendor", label: v.name, sub: v.category, href: `/grc/vendors` })
  );
  return results;
}

export function GlobalSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<SearchResult[]>([]);
  const [cursor, setCursor] = useState(0);

  // Keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Build index when opening
  useEffect(() => {
    if (open) {
      setIndex(buildIndex());
      setQuery("");
      setCursor(0);
    }
  }, [open]);

  const results = query.length < 1
    ? []
    : index.filter((r) =>
        r.label.toLowerCase().includes(query.toLowerCase()) ||
        r.sub.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8);

  const navigate = useCallback((result: SearchResult) => {
    router.push(result.href);
    setOpen(false);
  }, [router]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setCursor((c) => Math.min(c + 1, results.length - 1)); }
    if (e.key === "ArrowUp")   { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)); }
    if (e.key === "Enter" && results[cursor]) navigate(results[cursor]);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />

      {/* Panel */}
      <div className="relative w-full max-w-lg rounded-xl border bg-white shadow-2xl overflow-hidden">
        {/* Input */}
        <div className="flex items-center gap-3 border-b px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => { setQuery(e.target.value); setCursor(0); }}
            onKeyDown={onKeyDown}
            placeholder="Search controls, risks, tasks, incidents, vendors…"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-navy">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        {results.length > 0 ? (
          <ul className="py-2 max-h-80 overflow-y-auto">
            {results.map((r, i) => {
              const meta = TYPE_META[r.type];
              const Icon = meta.icon;
              return (
                <li key={r.id}>
                  <button
                    onClick={() => navigate(r)}
                    onMouseEnter={() => setCursor(i)}
                    className={cn(
                      "flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors",
                      cursor === i ? "bg-blue/5" : "hover:bg-muted/50"
                    )}
                  >
                    <Icon className={cn("h-4 w-4 shrink-0", meta.colour)} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-navy truncate">{r.label}</p>
                      <p className="text-xs text-muted-foreground capitalize">{r.sub}</p>
                    </div>
                    <span className={cn("shrink-0 rounded px-1.5 py-0.5 text-xs font-medium bg-muted", meta.colour)}>
                      {meta.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : query.length > 0 ? (
          <div className="flex flex-col items-center py-8 text-center">
            <p className="text-sm text-muted-foreground">No results for <strong>&ldquo;{query}&rdquo;</strong></p>
          </div>
        ) : (
          <div className="flex flex-col items-center py-6 text-center">
            <p className="text-xs text-muted-foreground">Type to search across controls, risks, tasks, incidents and vendors</p>
          </div>
        )}

        <div className="border-t px-4 py-2 flex items-center gap-4 text-xs text-muted-foreground">
          <span><kbd className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px]">↑↓</kbd> navigate</span>
          <span><kbd className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px]">↵</kbd> open</span>
          <span><kbd className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px]">esc</kbd> close</span>
          <span className="ml-auto"><kbd className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px]">Ctrl K</kbd></span>
        </div>
      </div>
    </div>
  );
}

// Trigger button to show in the top bar
export function GlobalSearchTrigger() {
  function trigger() {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }));
  }
  return (
    <button
      onClick={trigger}
      className="flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted transition-colors"
    >
      <Search className="h-3.5 w-3.5" />
      <span className="hidden sm:inline">Search…</span>
      <kbd className="hidden sm:inline rounded bg-background border px-1.5 py-0.5 font-mono text-[10px]">Ctrl K</kbd>
    </button>
  );
}

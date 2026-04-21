"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ListChecks, Loader2, Search, CheckSquare, Square, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { ControlStatusBadge } from "@/components/grc/ControlStatusBadge";
import {
  getFrameworkInstances,
  getControlInstances,
  updateControl,
} from "@/lib/grc/demo-store";
import { getFramework } from "@/lib/grc/frameworks";
import type { ControlInstance, ControlStatus } from "@/lib/grc/types";
import { cn } from "@/lib/utils";

const STATUS_FILTERS: { value: ControlStatus | "all"; label: string }[] = [
  { value: "all",            label: "All" },
  { value: "not_started",    label: "Not Started" },
  { value: "in_progress",    label: "In Progress" },
  { value: "implemented",    label: "Implemented" },
  { value: "not_applicable", label: "N/A" },
];

const BULK_STATUSES: { value: ControlStatus; label: string }[] = [
  { value: "not_started",    label: "Not Started" },
  { value: "in_progress",    label: "In Progress" },
  { value: "implemented",    label: "Implemented" },
  { value: "not_applicable", label: "N/A" },
];

export default function ControlsPage() {
  const { isLoading, isDemo } = useGrcAuth();
  const [controls, setControls] = useState<ControlInstance[]>([]);
  const [frameworkMap, setFrameworkMap] = useState<Record<string, string>>({});
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ControlStatus | "all">("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [bulkMenuOpen, setBulkMenuOpen] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setControls(getControlInstances());
      const instances = getFrameworkInstances();
      const map: Record<string, string> = {};
      for (const inst of instances) {
        const fw = getFramework(inst.definition_slug);
        map[inst.id] = fw?.name ?? inst.name;
      }
      setFrameworkMap(map);
    }
  }, [isLoading]);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue" />
      </div>
    );
  }

  const filtered = controls.filter((c) => {
    if (statusFilter !== "all" && c.status !== statusFilter) return false;
    if (search && !c.title.toLowerCase().includes(search.toLowerCase()) && !c.code.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const allFilteredSelected = filtered.length > 0 && filtered.every((c) => selected.has(c.id));

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function toggleSelectAll() {
    if (allFilteredSelected) {
      setSelected((prev) => {
        const next = new Set(prev);
        filtered.forEach((c) => next.delete(c.id));
        return next;
      });
    } else {
      setSelected((prev) => {
        const next = new Set(prev);
        filtered.forEach((c) => next.add(c.id));
        return next;
      });
    }
  }

  function handleBulkStatus(status: ControlStatus) {
    selected.forEach((id) => updateControl(id, { status }));
    setControls(getControlInstances());
    setSelected(new Set());
    setBulkMenuOpen(false);
  }

  return (
    <div>
      {isDemo && <DemoBanner />}

      <GrcPageHeader
        title="All Controls"
        description={`${controls.length} controls across all active frameworks.`}
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search controls..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {STATUS_FILTERS.map((sf) => (
            <button key={sf.value} onClick={() => { setStatusFilter(sf.value); setSelected(new Set()); }}
              className={cn("rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                statusFilter === sf.value ? "bg-blue text-white" : "bg-muted text-muted-foreground hover:bg-muted/80")}>
              {sf.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bulk action bar */}
      {selected.size > 0 && (
        <div className="mb-4 flex items-center gap-3 rounded-lg border border-blue/30 bg-blue/5 px-4 py-2.5">
          <span className="text-sm font-medium text-blue">{selected.size} selected</span>
          <div className="relative">
            <Button size="sm" variant="outline" onClick={() => setBulkMenuOpen((o) => !o)} className="gap-1">
              Set Status <ChevronDown className="h-3 w-3" />
            </Button>
            {bulkMenuOpen && (
              <div className="absolute left-0 top-full mt-1 z-20 min-w-40 rounded-lg border bg-white shadow-lg py-1">
                {BULK_STATUSES.map((s) => (
                  <button key={s.value} onClick={() => handleBulkStatus(s.value)}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-muted transition-colors">
                    {s.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button onClick={() => setSelected(new Set())} className="ml-auto text-xs text-muted-foreground hover:text-navy">
            Clear
          </button>
        </div>
      )}

      {/* Select all + count */}
      {filtered.length > 0 && (
        <div className="flex items-center gap-2 mb-2 px-1">
          <button onClick={toggleSelectAll} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-navy transition-colors">
            {allFilteredSelected
              ? <CheckSquare className="h-4 w-4 text-blue" />
              : <Square className="h-4 w-4" />}
            {allFilteredSelected ? "Deselect all" : `Select all ${filtered.length}`}
          </button>
        </div>
      )}

      {/* Controls List */}
      {filtered.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <ListChecks className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <p className="text-sm text-muted-foreground">No controls match your filters.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-1.5">
          {filtered.map((control) => {
            const isChecked = selected.has(control.id);
            return (
              <div key={control.id} className={cn("group flex items-center gap-2 rounded-lg border bg-card transition-all",
                isChecked ? "border-blue/40 bg-blue/5" : "hover:border-border/80 hover:shadow-sm")}>
                <button
                  onClick={() => toggleSelect(control.id)}
                  className="pl-3 py-3 shrink-0 text-muted-foreground hover:text-blue transition-colors"
                  aria-label="Select control"
                >
                  {isChecked ? <CheckSquare className="h-4 w-4 text-blue" /> : <Square className="h-4 w-4" />}
                </button>
                <Link href={`/grc/controls/${control.id}`} className="flex flex-1 items-center justify-between p-3 pl-1 min-w-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="rounded bg-muted px-2 py-0.5 text-xs font-mono text-muted-foreground shrink-0">
                      {control.code}
                    </span>
                    <div className="min-w-0">
                      <span className="text-sm font-medium text-navy truncate block">{control.title}</span>
                      <span className="text-xs text-muted-foreground">{frameworkMap[control.framework_instance_id] ?? ""}</span>
                    </div>
                  </div>
                  <ControlStatusBadge status={control.status} />
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

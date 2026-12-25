"use client";

import { useEffect, useState } from "react";
import { ClipboardList, Search, Trash2, Plus, Pencil } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { getAuditLog } from "@/lib/grc/demo-store";
import type { AuditEntry, AuditAction, AuditEntity } from "@/lib/grc/types";
import { cn } from "@/lib/utils";

const ACTION_META: Record<AuditAction, { label: string; icon: React.ComponentType<{ className?: string }>; colour: string }> = {
  create: { label: "Created", icon: Plus,   colour: "text-green bg-green/10" },
  update: { label: "Updated", icon: Pencil, colour: "text-blue bg-blue/10" },
  delete: { label: "Deleted", icon: Trash2, colour: "text-red bg-red/10" },
};

const ENTITY_LABELS: Record<AuditEntity, string> = {
  control: "Control", risk: "Risk", task: "Task",
  incident: "Incident", vendor: "Vendor", policy: "Policy",
  evidence: "Evidence", framework: "Framework",
};

const ENTITY_FILTERS: (AuditEntity | "all")[] = [
  "all", "control", "risk", "task", "incident", "vendor", "policy",
];

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

export default function AuditTrailPage() {
  const { isLoading, isDemo } = useGrcAuth();
  const [log, setLog] = useState<AuditEntry[]>([]);
  const [search, setSearch] = useState("");
  const [entityFilter, setEntityFilter] = useState<AuditEntity | "all">("all");
  const [actionFilter, setActionFilter] = useState<AuditAction | "all">("all");

  useEffect(() => {
    if (!isLoading) setLog(getAuditLog());
  }, [isLoading]);

  if (isLoading) return null;

  const filtered = log.filter((e) => {
    if (entityFilter !== "all" && e.entity !== entityFilter) return false;
    if (actionFilter !== "all" && e.action !== actionFilter) return false;
    if (search && !e.entity_label.toLowerCase().includes(search.toLowerCase()) && !e.detail?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div>
      {isDemo && <DemoBanner />}
      <GrcPageHeader
        title="Audit Trail"
        description="A chronological log of all changes made within TrustGRC."
      />

      {/* Filters */}
      <div className="mb-6 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search log…" className="pl-9" />
        </div>
        <div className="flex flex-wrap gap-2">
          {ENTITY_FILTERS.map((f) => (
            <button key={f} onClick={() => setEntityFilter(f)}
              className={cn("rounded-full border px-3 py-1 text-xs font-medium capitalize transition-colors",
                entityFilter === f ? "bg-navy text-white border-navy" : "border-border text-muted-foreground")}>
              {f === "all" ? "All Types" : ENTITY_LABELS[f as AuditEntity]}
            </button>
          ))}
          <div className="w-px bg-border mx-1" />
          {(["all", "create", "update", "delete"] as const).map((a) => (
            <button key={a} onClick={() => setActionFilter(a)}
              className={cn("rounded-full border px-3 py-1 text-xs font-medium capitalize transition-colors",
                actionFilter === a ? "bg-navy text-white border-navy" : "border-border text-muted-foreground")}>
              {a === "all" ? "All Actions" : a}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-3 gap-4">
        <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-navy">{log.length}</p><p className="text-xs text-muted-foreground">Total Events</p></CardContent></Card>
        <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-green">{log.filter(e => e.action === "create").length}</p><p className="text-xs text-muted-foreground">Created</p></CardContent></Card>
        <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-red">{log.filter(e => e.action === "delete").length}</p><p className="text-xs text-muted-foreground">Deleted</p></CardContent></Card>
      </div>

      {/* Log */}
      {filtered.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center py-16 text-center">
            <ClipboardList className="h-12 w-12 text-muted-foreground/30 mb-3" />
            <p className="text-sm font-medium text-navy">No audit events yet</p>
            <p className="text-xs text-muted-foreground mt-1">Events are recorded automatically as you create, update, or delete items.</p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              {filtered.map((entry) => {
                const meta = ACTION_META[entry.action];
                const Icon = meta.icon;
                return (
                  <div key={entry.id} className="flex items-start gap-4 px-5 py-3">
                    <div className={cn("mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full", meta.colour)}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-sm font-medium text-navy">{entry.entity_label}</span>
                        <span className="text-xs text-muted-foreground capitalize">{ENTITY_LABELS[entry.entity]}</span>
                        <span className={cn("text-xs font-medium capitalize px-1.5 py-0.5 rounded", meta.colour)}>{meta.label}</span>
                      </div>
                      {entry.detail && (
                        <p className="text-xs text-muted-foreground mt-0.5">{entry.detail}</p>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs text-muted-foreground">{timeAgo(entry.created_at)}</p>
                      <p className="text-xs text-muted-foreground">{entry.performed_by}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

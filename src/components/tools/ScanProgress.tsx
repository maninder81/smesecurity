"use client";

import { Loader2, CheckCircle2, XCircle, Clock } from "lucide-react";

export type CategoryStatus = "pending" | "running" | "complete" | "error";

export interface ScanCategory {
  name: string;
  status: CategoryStatus;
  grade?: string;
  score?: number;
  findingsCount?: number;
}

interface ScanProgressProps {
  categories: ScanCategory[];
  elapsed?: number; // seconds
}

function gradeColour(grade: string): string {
  if (grade === "A+" || grade === "A") return "text-green";
  if (grade === "B") return "text-green/70";
  if (grade === "C") return "text-amber";
  if (grade === "D") return "text-orange-500";
  return "text-red";
}

function StatusIcon({ status }: { status: CategoryStatus }) {
  if (status === "running") {
    return <Loader2 className="h-4 w-4 animate-spin text-blue" />;
  }
  if (status === "complete") {
    return <CheckCircle2 className="h-4 w-4 text-green" />;
  }
  if (status === "error") {
    return <XCircle className="h-4 w-4 text-red" />;
  }
  return <Clock className="h-4 w-4 text-muted-foreground" />;
}

export function ScanProgress({ categories, elapsed }: ScanProgressProps) {
  const complete = categories.filter((c) => c.status === "complete").length;
  const total = categories.length;
  const pct = total > 0 ? Math.round((complete / total) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Overall progress bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {complete}/{total} checks complete
          </span>
          {elapsed !== undefined && <span>{elapsed}s elapsed</span>}
        </div>
        <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-blue transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Category list */}
      <div className="grid gap-2 sm:grid-cols-2">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className={`flex items-center justify-between rounded-lg border px-3 py-2 text-sm transition-colors ${
              cat.status === "complete"
                ? "border-border bg-background"
                : cat.status === "running"
                  ? "border-blue/30 bg-blue/5"
                  : cat.status === "error"
                    ? "border-red/30 bg-red/5"
                    : "border-border bg-muted/30"
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <StatusIcon status={cat.status} />
              <span
                className={`truncate ${cat.status === "pending" ? "text-muted-foreground" : "text-navy"}`}
              >
                {cat.name}
              </span>
            </div>

            {cat.status === "complete" && cat.grade && (
              <span className={`text-xs font-bold shrink-0 ${gradeColour(cat.grade)}`}>
                {cat.grade}
              </span>
            )}
            {cat.status === "running" && (
              <span className="text-xs text-blue shrink-0">Scanning…</span>
            )}
            {cat.status === "error" && (
              <span className="text-xs text-red shrink-0">Error</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { FindingCard } from "./FindingCard";
import type { Finding, Severity } from "@/lib/tools/scan-utils";

const SEVERITY_ORDER: Severity[] = [
  "critical",
  "high",
  "medium",
  "low",
  "info",
  "pass",
];

const SEVERITY_LABELS: Record<Severity, string> = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
  low: "Low",
  info: "Info",
  pass: "Pass",
};

const SEVERITY_COLOURS: Record<Severity, string> = {
  critical: "text-red",
  high: "text-orange-600",
  medium: "text-amber",
  low: "text-blue",
  info: "text-muted-foreground",
  pass: "text-green",
};

interface FindingsListProps {
  findings: Finding[];
  showFilter?: boolean;
}

export function FindingsList({ findings, showFilter = true }: FindingsListProps) {
  const [activeFilter, setActiveFilter] = useState<Severity | "all">("all");

  const counts: Partial<Record<Severity, number>> = {};
  for (const f of findings) {
    counts[f.severity] = (counts[f.severity] ?? 0) + 1;
  }

  const presentSeverities = SEVERITY_ORDER.filter((s) => (counts[s] ?? 0) > 0);

  const filtered =
    activeFilter === "all"
      ? findings
      : findings.filter((f) => f.severity === activeFilter);

  if (findings.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-6">
        No findings to display.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {/* Filter tabs */}
      {showFilter && presentSeverities.length > 1 && (
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              activeFilter === "all"
                ? "bg-navy text-white"
                : "bg-muted text-muted-foreground hover:text-navy"
            }`}
          >
            All ({findings.length})
          </button>
          {presentSeverities.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setActiveFilter(s)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                activeFilter === s
                  ? "bg-navy text-white"
                  : "bg-muted hover:text-navy"
              } ${activeFilter !== s ? SEVERITY_COLOURS[s] : ""}`}
            >
              {SEVERITY_LABELS[s]} ({counts[s]})
            </button>
          ))}
        </div>
      )}

      {/* Findings grouped by severity */}
      {activeFilter === "all" ? (
        <div className="space-y-4">
          {presentSeverities.map((severity) => {
            const group = filtered.filter((f) => f.severity === severity);
            if (group.length === 0) return null;
            return (
              <div key={severity} className="space-y-2">
                <h4
                  className={`text-xs font-semibold uppercase tracking-wide ${SEVERITY_COLOURS[severity]}`}
                >
                  {SEVERITY_LABELS[severity]} ({group.length})
                </h4>
                <div className="space-y-2">
                  {group.map((f) => (
                    <FindingCard
                      key={f.id}
                      finding={f}
                      defaultExpanded={severity === "critical"}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((f) => (
            <FindingCard key={f.id} finding={f} />
          ))}
        </div>
      )}
    </div>
  );
}

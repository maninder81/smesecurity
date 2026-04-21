"use client";

import type { ControlInstance, Risk, Task } from "../types";

// ── Helpers ──────────────────────────────────────────────────────────

function escapeCSV(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function downloadCSV(filename: string, content: string): void {
  const blob = new Blob(["\uFEFF" + content], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function toCSVRow(cells: string[]): string {
  return cells.map(escapeCSV).join(",");
}

// ── Controls CSV ─────────────────────────────────────────────────────

export function exportControlsCSV(
  controls: ControlInstance[],
  frameworkNameMap: Record<string, string>
): void {
  const headers = [
    "Code",
    "Title",
    "Framework",
    "Status",
    "Implementation Notes",
    "Last Updated",
  ];

  const rows = controls.map((c) =>
    toCSVRow([
      c.code,
      c.title,
      frameworkNameMap[c.framework_instance_id] ?? "Unknown",
      c.status.replace("_", " "),
      c.implementation_notes ?? "",
      new Date(c.updated_at).toLocaleDateString(),
    ])
  );

  const csv = [toCSVRow(headers), ...rows].join("\n");
  downloadCSV(
    `controls-export-${new Date().toISOString().slice(0, 10)}.csv`,
    csv
  );
}

// ── Risks CSV ────────────────────────────────────────────────────────

export function exportRisksCSV(risks: Risk[]): void {
  const headers = [
    "Title",
    "Category",
    "Likelihood",
    "Impact",
    "Score",
    "Treatment",
    "Status",
    "Description",
  ];

  const rows = risks.map((r) =>
    toCSVRow([
      r.title,
      r.category,
      String(r.likelihood),
      String(r.impact),
      String(r.inherent_score),
      r.treatment,
      r.status,
      r.description,
    ])
  );

  const csv = [toCSVRow(headers), ...rows].join("\n");
  downloadCSV(
    `risks-export-${new Date().toISOString().slice(0, 10)}.csv`,
    csv
  );
}

// ── Tasks CSV ────────────────────────────────────────────────────────

export function exportTasksCSV(tasks: Task[]): void {
  const headers = [
    "Title",
    "Priority",
    "Status",
    "Due Date",
    "Description",
    "Created",
  ];

  const rows = tasks.map((t) =>
    toCSVRow([
      t.title,
      t.priority,
      t.status.replace("_", " "),
      t.due_date ? new Date(t.due_date).toLocaleDateString() : "",
      t.description,
      new Date(t.created_at).toLocaleDateString(),
    ])
  );

  const csv = [toCSVRow(headers), ...rows].join("\n");
  downloadCSV(
    `tasks-export-${new Date().toISOString().slice(0, 10)}.csv`,
    csv
  );
}

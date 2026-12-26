"use client";

import { Loader2, CheckCircle2, XCircle, Clock } from "lucide-react";

type Status = "pending" | "running" | "complete" | "error";

interface CategoryScoreCardProps {
  category: string;
  grade?: string;
  score?: number;
  criticalCount?: number;
  highCount?: number;
  mediumCount?: number;
  lowCount?: number;
  status?: Status;
}

function gradeColour(grade: string) {
  if (grade === "N/A") return { bg: "bg-muted/30", text: "text-muted-foreground", border: "border-border" };
  if (grade === "A+" || grade === "A") return { bg: "bg-green/10", text: "text-green", border: "border-green/30" };
  if (grade === "B") return { bg: "bg-green/5", text: "text-green/80", border: "border-green/20" };
  if (grade === "C") return { bg: "bg-amber/10", text: "text-amber", border: "border-amber/30" };
  if (grade === "D") return { bg: "bg-orange-500/10", text: "text-orange-600", border: "border-orange-500/30" };
  return { bg: "bg-red/10", text: "text-red", border: "border-red/30" };
}

export function CategoryScoreCard({
  category,
  grade,
  score,
  criticalCount = 0,
  highCount = 0,
  mediumCount = 0,
  lowCount = 0,
  status = "pending",
}: CategoryScoreCardProps) {
  const totalIssues = criticalCount + highCount + mediumCount + lowCount;
  const colours = grade ? gradeColour(grade) : null;

  return (
    <div
      className={`rounded-lg border p-3 flex flex-col gap-2 ${
        status === "complete" && colours
          ? `${colours.border} ${colours.bg}`
          : status === "running"
            ? "border-blue/30 bg-blue/5"
            : status === "error"
              ? "border-red/30 bg-red/5"
              : "border-border bg-muted/30"
      }`}
    >
      {/* Top row: category + status icon */}
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-navy truncate">{category}</p>
        {status === "running" && <Loader2 className="h-3.5 w-3.5 animate-spin text-blue shrink-0" />}
        {status === "complete" && <CheckCircle2 className="h-3.5 w-3.5 text-green shrink-0" />}
        {status === "error" && <XCircle className="h-3.5 w-3.5 text-red shrink-0" />}
        {status === "pending" && <Clock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />}
      </div>

      {/* Grade + score */}
      {status === "complete" && grade && colours ? (
        <>
          <div className="flex items-baseline gap-1.5">
            <span className={`text-2xl font-bold ${colours.text}`}>{grade}</span>
            {score !== undefined && grade !== "N/A" && (
              <span className="text-xs text-muted-foreground">{score}/100</span>
            )}
          </div>
          {grade === "N/A" ? (
            <p className="text-xs text-muted-foreground">Could not be checked</p>
          ) : totalIssues > 0 ? (
            <div className="flex flex-wrap gap-1">
              {criticalCount > 0 && (
                <span className="text-xs bg-red/10 text-red rounded px-1.5 py-0.5">
                  {criticalCount} critical
                </span>
              )}
              {highCount > 0 && (
                <span className="text-xs bg-orange-500/10 text-orange-600 rounded px-1.5 py-0.5">
                  {highCount} high
                </span>
              )}
              {mediumCount > 0 && (
                <span className="text-xs bg-amber/10 text-amber rounded px-1.5 py-0.5">
                  {mediumCount} medium
                </span>
              )}
              {lowCount > 0 && (
                <span className="text-xs bg-blue/10 text-blue rounded px-1.5 py-0.5">
                  {lowCount} low
                </span>
              )}
            </div>
          ) : (
            <p className="text-xs text-green">All clear</p>
          )}
        </>
      ) : status === "running" ? (
        <p className="text-xs text-blue">Scanning…</p>
      ) : status === "error" ? (
        <p className="text-xs text-red">Check failed</p>
      ) : (
        <p className="text-xs text-muted-foreground">Waiting…</p>
      )}
    </div>
  );
}

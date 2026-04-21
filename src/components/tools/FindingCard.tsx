"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  AlertOctagon,
  Info,
  CheckCircle2,
} from "lucide-react";
import type { Finding, Severity } from "@/lib/tools/scan-utils";

function severityConfig(severity: Severity) {
  switch (severity) {
    case "critical":
      return {
        label: "Critical",
        bg: "bg-red/10",
        border: "border-red/30",
        text: "text-red",
        icon: <AlertOctagon className="h-4 w-4 text-red" />,
      };
    case "high":
      return {
        label: "High",
        bg: "bg-orange-500/10",
        border: "border-orange-500/30",
        text: "text-orange-600",
        icon: <AlertTriangle className="h-4 w-4 text-orange-500" />,
      };
    case "medium":
      return {
        label: "Medium",
        bg: "bg-amber/10",
        border: "border-amber/30",
        text: "text-amber",
        icon: <AlertTriangle className="h-4 w-4 text-amber" />,
      };
    case "low":
      return {
        label: "Low",
        bg: "bg-blue/10",
        border: "border-blue/30",
        text: "text-blue",
        icon: <Info className="h-4 w-4 text-blue" />,
      };
    case "info":
      return {
        label: "Info",
        bg: "bg-muted",
        border: "border-border",
        text: "text-muted-foreground",
        icon: <Info className="h-4 w-4 text-muted-foreground" />,
      };
    case "pass":
      return {
        label: "Pass",
        bg: "bg-green/10",
        border: "border-green/30",
        text: "text-green",
        icon: <CheckCircle2 className="h-4 w-4 text-green" />,
      };
  }
}

interface FindingCardProps {
  finding: Finding;
  defaultExpanded?: boolean;
}

export function FindingCard({ finding, defaultExpanded = false }: FindingCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const cfg = severityConfig(finding.severity);

  return (
    <div className={`rounded-lg border ${cfg.border} overflow-hidden`}>
      {/* Header */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className={`w-full flex items-start gap-3 p-3 text-left ${cfg.bg} hover:brightness-95 transition-all`}
      >
        <div className="shrink-0 mt-0.5">{cfg.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-semibold uppercase tracking-wide ${cfg.text}`}>
              {cfg.label}
            </span>
            <span className="text-xs text-muted-foreground">{finding.category}</span>
          </div>
          <p className="text-sm font-medium text-navy mt-0.5">{finding.title}</p>
          {!expanded && (
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
              {finding.description}
            </p>
          )}
        </div>
        <div className="shrink-0 text-muted-foreground mt-0.5">
          {expanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </div>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="p-3 space-y-3 bg-background border-t border-border/50">
          <div>
            <p className="text-xs font-semibold text-navy mb-1">What this means</p>
            <p className="text-sm text-muted-foreground">{finding.description}</p>
          </div>

          {finding.evidence && (
            <div>
              <p className="text-xs font-semibold text-navy mb-1">Evidence</p>
              <code className="block text-xs bg-muted rounded px-2 py-1.5 text-muted-foreground break-all">
                {finding.evidence}
              </code>
            </div>
          )}

          {finding.technical_detail && (
            <div>
              <p className="text-xs font-semibold text-navy mb-1">Technical detail</p>
              <p className="text-xs text-muted-foreground">{finding.technical_detail}</p>
            </div>
          )}

          <div>
            <p className="text-xs font-semibold text-navy mb-1">How to fix</p>
            <p className="text-sm text-muted-foreground whitespace-pre-line">
              {finding.remediation}
            </p>
          </div>

          {finding.cve_ids && finding.cve_ids.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-navy mb-1">CVE References</p>
              <div className="flex flex-wrap gap-1">
                {finding.cve_ids.map((cve) => (
                  <a
                    key={cve}
                    href={`https://nvd.nist.gov/vuln/detail/${cve}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded px-1.5 py-0.5 text-xs bg-red/10 text-red hover:bg-red/20 transition-colors"
                  >
                    {cve}
                  </a>
                ))}
              </div>
            </div>
          )}

          {finding.grc_control_codes && finding.grc_control_codes.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-navy mb-1">
                GRC Controls
              </p>
              <div className="flex flex-wrap gap-1">
                {finding.grc_control_codes.map((code) => (
                  <span
                    key={code}
                    className="inline-flex items-center rounded px-1.5 py-0.5 text-xs bg-blue/10 text-blue"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

import { cn } from "@/lib/utils";
import type { Severity } from "@/lib/news/feeds";

const STYLES: Record<Severity, string> = {
  critical: "bg-red/10 text-red border-red/30",
  high: "bg-amber/10 text-amber border-amber/30",
  medium: "bg-blue/10 text-blue border-blue/30",
  low: "bg-green/10 text-green border-green/30",
  info: "bg-muted text-muted-foreground border-border",
};

const LABELS: Record<Severity, string> = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
  low: "Low",
  info: "Info",
};

export function SeverityBadge({
  severity,
  className,
}: {
  severity: Severity | null;
  className?: string;
}) {
  if (!severity) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
        STYLES[severity],
        className
      )}
    >
      {LABELS[severity]}
    </span>
  );
}

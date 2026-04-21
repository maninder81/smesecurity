import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ControlStatus } from "@/lib/grc/types";

const statusConfig: Record<
  ControlStatus,
  { label: string; className: string }
> = {
  not_started: {
    label: "Not Started",
    className: "bg-muted text-muted-foreground hover:bg-muted",
  },
  in_progress: {
    label: "In Progress",
    className: "bg-amber/10 text-amber hover:bg-amber/10",
  },
  implemented: {
    label: "Implemented",
    className: "bg-green/10 text-green hover:bg-green/10",
  },
  not_applicable: {
    label: "N/A",
    className: "bg-muted text-muted-foreground/60 hover:bg-muted",
  },
};

interface ControlStatusBadgeProps {
  status: ControlStatus;
  className?: string;
}

export function ControlStatusBadge({ status, className }: ControlStatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <Badge variant="secondary" className={cn(config.className, className)}>
      {config.label}
    </Badge>
  );
}

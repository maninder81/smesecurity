import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { PolicyStatus } from "@/lib/grc/types";

const statusConfig: Record<PolicyStatus, { label: string; className: string }> = {
  draft: {
    label: "Draft",
    className: "bg-amber/10 text-amber hover:bg-amber/10",
  },
  active: {
    label: "Active",
    className: "bg-green/10 text-green hover:bg-green/10",
  },
  archived: {
    label: "Archived",
    className: "bg-muted text-muted-foreground hover:bg-muted",
  },
};

interface PolicyStatusBadgeProps {
  status: PolicyStatus;
  className?: string;
}

export function PolicyStatusBadge({ status, className }: PolicyStatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <Badge variant="secondary" className={cn(config.className, className)}>
      {config.label}
    </Badge>
  );
}

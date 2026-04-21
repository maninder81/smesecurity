import { CheckCircle, AlertTriangle, XCircle, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Status = "pass" | "warn" | "fail" | "info";

interface ResultBadgeProps {
  status: Status;
  label: string;
}

const config: Record<Status, { icon: typeof CheckCircle; className: string; text: string }> = {
  pass: {
    icon: CheckCircle,
    className: "bg-green/10 text-green border-green/20 hover:bg-green/10",
    text: "Pass",
  },
  warn: {
    icon: AlertTriangle,
    className: "bg-amber/10 text-amber border-amber/20 hover:bg-amber/10",
    text: "Warning",
  },
  fail: {
    icon: XCircle,
    className: "bg-red/10 text-red border-red/20 hover:bg-red/10",
    text: "Fail",
  },
  info: {
    icon: Shield,
    className: "bg-blue/10 text-blue border-blue/20 hover:bg-blue/10",
    text: "Info",
  },
};

export function ResultBadge({ status, label }: ResultBadgeProps) {
  const { icon: Icon, className, text } = config[status];

  return (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 shrink-0" style={{ color: status === "pass" ? "#10B981" : status === "warn" ? "#F59E0B" : status === "fail" ? "#EF4444" : "#3B82F6" }} />
        <span className="text-sm font-medium">{label}</span>
      </div>
      <Badge variant="outline" className={className}>
        {text}
      </Badge>
    </div>
  );
}

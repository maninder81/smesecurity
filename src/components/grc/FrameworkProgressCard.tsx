import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, ArrowRight } from "lucide-react";
import type { FrameworkProgress } from "@/lib/grc/types";

interface FrameworkProgressCardProps {
  framework: FrameworkProgress;
}

export function FrameworkProgressCard({
  framework,
}: FrameworkProgressCardProps) {
  const percentage =
    framework.total_controls > 0
      ? Math.round(
          (framework.implemented / framework.total_controls) * 100
        )
      : 0;

  const barColour =
    percentage >= 80
      ? "bg-green"
      : percentage >= 50
        ? "bg-amber"
        : "bg-red";

  return (
    <Link href={`/grc/frameworks/${framework.framework_slug}`}>
      <Card className="transition-shadow hover:shadow-md">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue/10 p-2">
                <Shield className="h-4 w-4 text-blue" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-navy">
                  {framework.framework_name}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {framework.implemented} / {framework.total_controls} controls
                  implemented
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground" />
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium text-navy">{percentage}%</span>
            </div>
            <div className="h-2 rounded-full bg-muted">
              <div
                className={`h-2 rounded-full ${barColour} transition-all`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
            <span>
              <span className="font-medium text-green">
                {framework.implemented}
              </span>{" "}
              Done
            </span>
            <span>
              <span className="font-medium text-amber">
                {framework.in_progress}
              </span>{" "}
              In Progress
            </span>
            <span>
              <span className="font-medium text-muted-foreground">
                {framework.not_started}
              </span>{" "}
              To Do
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

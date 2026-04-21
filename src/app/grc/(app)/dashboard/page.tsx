"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle,
  Clock,
  AlertCircle,
  ListChecks,
  ArrowRight,
  Loader2,
  CalendarClock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { StatCard } from "@/components/grc/StatCard";
import { ComplianceScoreCard } from "@/components/grc/ComplianceScoreCard";
import { FrameworkProgressCard } from "@/components/grc/FrameworkProgressCard";
import { ControlStatusBadge } from "@/components/grc/ControlStatusBadge";
import {
  getFrameworkInstances,
  getControlsByFramework,
  getControlInstances,
  getSnapshots,
} from "@/lib/grc/demo-store";
import { getFramework, getControlDefinition } from "@/lib/grc/frameworks";
import { computeFrameworkScore, computeOverallScore, countByStatus } from "@/lib/grc/scoring";
import { ComplianceTrend } from "@/components/grc/ComplianceTrend";
import type { FrameworkProgress, ControlInstance, ComplianceSnapshot } from "@/lib/grc/types";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { isLoading, hasCompletedOnboarding, isDemo, org } = useGrcAuth();
  const router = useRouter();

  const [frameworkProgress, setFrameworkProgress] = useState<FrameworkProgress[]>([]);
  const [allControls, setAllControls] = useState<ControlInstance[]>([]);
  const [overallScore, setOverallScore] = useState(0);
  const [snapshots, setSnapshots] = useState<ComplianceSnapshot[]>([]);

  useEffect(() => {
    if (!isLoading && !hasCompletedOnboarding) {
      router.push("/grc/onboarding");
      return;
    }

    if (!isLoading && hasCompletedOnboarding) {
      // Load data from demo store
      const instances = getFrameworkInstances();
      const progress: FrameworkProgress[] = [];
      const allCtrl: ControlInstance[] = [];

      for (const inst of instances) {
        const controls = getControlsByFramework(inst.id);
        allCtrl.push(...controls);
        const counts = countByStatus(controls);
        const score = computeFrameworkScore(controls);

        const fw = getFramework(inst.definition_slug);

        progress.push({
          framework_instance_id: inst.id,
          framework_slug: inst.definition_slug,
          framework_name: fw?.name ?? inst.name,
          total_controls: counts.total,
          implemented: counts.implemented,
          in_progress: counts.in_progress,
          not_started: counts.not_started,
          not_applicable: counts.not_applicable,
          score,
        });
      }

      setFrameworkProgress(progress);
      setAllControls(allCtrl);
      setSnapshots(getSnapshots());

      const overall = computeOverallScore(
        progress.map((p) => ({
          score: p.score,
          controlCount: p.total_controls - p.not_applicable,
        }))
      );
      setOverallScore(overall);
    }
  }, [isLoading, hasCompletedOnboarding, router]);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue" />
      </div>
    );
  }

  const totals = countByStatus(allControls);

  // Get top 5 recommended actions (not_started controls sorted by framework priority)
  const recommendedActions = allControls
    .filter((c) => c.status === "not_started")
    .slice(0, 5);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const soon = new Date(today);
  soon.setDate(soon.getDate() + 30);

  const reviewReminders = allControls
    .filter((c) => c.review_date)
    .map((c) => ({ ...c, reviewAt: new Date(c.review_date!) }))
    .filter((c) => c.reviewAt <= soon)
    .sort((a, b) => a.reviewAt.getTime() - b.reviewAt.getTime())
    .slice(0, 5);

  return (
    <div>
      {isDemo && <DemoBanner />}

      <GrcPageHeader
        title={`Welcome back${org?.name ? `, ${org.name}` : ""}`}
        description="Here's an overview of your compliance posture across all active frameworks."
      />

      {/* Score + Stats Row */}
      <div className="grid gap-6 lg:grid-cols-5 mb-8">
        <div className="lg:col-span-1">
          <ComplianceScoreCard score={overallScore} />
        </div>
        <div className="lg:col-span-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Controls"
            value={totals.total}
            icon={ListChecks}
            colour="text-navy"
            bgColour="bg-muted"
          />
          <StatCard
            label="Implemented"
            value={totals.implemented}
            icon={CheckCircle}
            colour="text-green"
            bgColour="bg-green/10"
          />
          <StatCard
            label="In Progress"
            value={totals.in_progress}
            icon={Clock}
            colour="text-amber"
            bgColour="bg-amber/10"
          />
          <StatCard
            label="Not Started"
            value={totals.not_started}
            icon={AlertCircle}
            colour="text-red"
            bgColour="bg-red/10"
          />
        </div>
      </div>

      {/* Framework Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-navy">
            Framework Progress
          </h3>
          <Link
            href="/grc/frameworks"
            className="text-sm text-blue hover:underline flex items-center gap-1"
          >
            View All <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {frameworkProgress.map((fp) => (
            <FrameworkProgressCard key={fp.framework_instance_id} framework={fp} />
          ))}
        </div>
      </div>

      {/* Compliance Trend */}
      {snapshots.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-navy">
              Compliance Trend
            </h3>
            <Link
              href="/grc/reports"
              className="text-sm text-blue hover:underline flex items-center gap-1"
            >
              View Reports <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <Card>
            <CardContent className="p-6">
              <ComplianceTrend snapshots={snapshots} />
            </CardContent>
          </Card>
        </div>
      )}

      {/* Review Date Reminders */}
      {reviewReminders.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-navy flex items-center gap-2">
              <CalendarClock className="h-5 w-5 text-amber" />
              Review Reminders
            </h3>
            <Link href="/grc/controls" className="text-sm text-blue hover:underline flex items-center gap-1">
              All Controls <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-2">
            {reviewReminders.map((control) => {
              const isOverdue = control.reviewAt < today;
              const daysUntil = Math.ceil((control.reviewAt.getTime() - today.getTime()) / 86400000);
              return (
                <Link key={control.id} href={`/grc/controls/${control.id}`}>
                  <Card className={cn("transition-shadow hover:shadow-sm", isOverdue ? "border-red/40 bg-red/5" : "border-amber/40 bg-amber/5")}>
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <CalendarClock className={cn("h-4 w-4 shrink-0", isOverdue ? "text-red" : "text-amber")} />
                        <div className="min-w-0">
                          <span className="text-sm font-medium text-navy truncate block">{control.title}</span>
                          <span className="text-xs text-muted-foreground">{control.code}</span>
                        </div>
                      </div>
                      <span className={cn("shrink-0 text-xs font-medium px-2 py-1 rounded-full",
                        isOverdue ? "bg-red/10 text-red" : "bg-amber/10 text-amber")}>
                        {isOverdue ? `${Math.abs(daysUntil)}d overdue` : daysUntil === 0 ? "Today" : `In ${daysUntil}d`}
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Recommended Actions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-navy">
            Recommended Next Steps
          </h3>
          <Link
            href="/grc/controls"
            className="text-sm text-blue hover:underline flex items-center gap-1"
          >
            View All Controls <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        {recommendedActions.length === 0 ? (
          <Card>
            <CardContent className="flex items-center gap-3 p-6">
              <CheckCircle className="h-5 w-5 text-green" />
              <p className="text-sm text-muted-foreground">
                Great job! All controls are either implemented or in progress.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {recommendedActions.map((control) => {
              const def = getControlDefinition(control.definition_id);
              return (
                <Link key={control.id} href={`/grc/controls/${control.id}`}>
                  <Card className="transition-shadow hover:shadow-sm">
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="rounded bg-muted px-2 py-0.5 text-xs font-mono text-muted-foreground shrink-0">
                          {control.code}
                        </span>
                        <span className="text-sm font-medium text-navy truncate">
                          {control.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 ml-4">
                        {def?.effort_estimate && (
                          <span className="hidden sm:inline text-xs text-muted-foreground">
                            {def.effort_estimate.replace(/_/g, " ")}
                          </span>
                        )}
                        <ControlStatusBadge status={control.status} />
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

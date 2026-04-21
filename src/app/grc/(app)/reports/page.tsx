"use client";

import { useEffect, useState } from "react";
import {
  FileText, Download, Loader2, Camera, Trash2, BarChart3, Table,
  Users, BookOpen, ClipboardCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { ComplianceTrend } from "@/components/grc/ComplianceTrend";
import {
  getControlInstances,
  getFrameworkInstances,
  getRisks,
  getTasks,
  getSnapshots,
  addSnapshot,
  deleteSnapshot,
  getIncidents,
} from "@/lib/grc/demo-store";
import { getFramework } from "@/lib/grc/frameworks";
import { computeFrameworkScore, computeOverallScore, countByStatus } from "@/lib/grc/scoring";
import { exportControlsCSV, exportRisksCSV, exportTasksCSV } from "@/lib/grc/reports/csv-export";
import {
  generateComplianceReport,
  generateExecutiveSummaryReport,
  generateBoardReport,
  generateFullAuditReport,
} from "@/lib/grc/reports/pdf-report";
import type { ComplianceSnapshot, FrameworkProgress } from "@/lib/grc/types";

type ReportType = "compliance" | "executive" | "board" | "full_audit";

export default function ReportsPage() {
  const { isLoading, isDemo, org } = useGrcAuth();
  const [snapshots, setSnapshots] = useState<ComplianceSnapshot[]>([]);
  const [generating, setGenerating] = useState<ReportType | null>(null);

  useEffect(() => {
    if (!isLoading) setSnapshots(getSnapshots());
  }, [isLoading]);

  function getFrameworkProgressData(): FrameworkProgress[] {
    const frameworks = getFrameworkInstances();
    const controls = getControlInstances();
    return frameworks.map((fi) => {
      const fwControls = controls.filter((c) => c.framework_instance_id === fi.id);
      const counts = countByStatus(fwControls);
      return {
        framework_instance_id: fi.id,
        framework_slug: fi.definition_slug,
        framework_name: fi.name,
        total_controls: fwControls.length,
        implemented: counts.implemented,
        in_progress: counts.in_progress,
        not_started: counts.not_started,
        not_applicable: counts.not_applicable,
        score: computeFrameworkScore(fwControls),
      };
    });
  }

  function buildBaseData() {
    const progressData = getFrameworkProgressData();
    const overallScore = computeOverallScore(progressData.map((f) => ({ score: f.score, controlCount: f.total_controls })));
    const grade = overallScore >= 90 ? "A" : overallScore >= 80 ? "B" : overallScore >= 60 ? "C" : overallScore >= 40 ? "D" : "F";
    const risks = getRisks();
    const controls = getControlInstances();
    const frameworks = getFrameworkInstances();
    const topControls = controls
      .filter((c) => c.status === "not_started")
      .slice(0, 10)
      .map((c) => ({ code: c.code, title: c.title, framework: frameworks.find((f) => f.id === c.framework_instance_id)?.name ?? "Unknown" }));
    return { progressData, overallScore, grade, risks, controls, topControls };
  }

  async function handleGenerate(type: ReportType) {
    if (!org) return;
    setGenerating(type);
    try {
      const { progressData, overallScore, grade, risks, controls, topControls } = buildBaseData();
      const base = { org, overallScore, grade, frameworkScores: progressData, risks, topControls, generatedAt: new Date().toLocaleDateString() };
      if (type === "compliance")  await generateComplianceReport(base);
      if (type === "executive")   await generateExecutiveSummaryReport(base);
      if (type === "board")       await generateBoardReport(base);
      if (type === "full_audit")  await generateFullAuditReport({ ...base, controls, tasks: getTasks(), incidents: getIncidents() });
    } finally {
      setGenerating(null);
    }
  }

  function handleTakeSnapshot() {
    if (!org) return;
    const progressData = getFrameworkProgressData();
    const controls = getControlInstances();
    const counts = countByStatus(controls);
    const overallScore = computeOverallScore(progressData.map((f) => ({ score: f.score, controlCount: f.total_controls })));
    addSnapshot({
      org_id: org.id,
      overall_score: overallScore,
      framework_scores: progressData.map((f) => ({ slug: f.framework_slug, name: f.framework_name, score: f.score })),
      total_controls: controls.length,
      implemented: counts.implemented,
      in_progress: counts.in_progress,
      not_started: counts.not_started,
    });
    setSnapshots(getSnapshots());
  }

  if (isLoading) {
    return <div className="flex h-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-blue" /></div>;
  }

  const PDF_REPORTS = [
    {
      type: "compliance" as ReportType,
      icon: FileText,
      title: "Compliance Report",
      description: "Full compliance status with framework progress, risk summary, and recommended next steps. Best for internal quarterly reviews.",
      badge: null,
    },
    {
      type: "executive" as ReportType,
      icon: ClipboardCheck,
      title: "Executive Summary",
      description: "Concise 2-page overview with key metrics in a C-suite-friendly format. Score, grade, top risks, and framework status at a glance.",
      badge: "C-Suite",
    },
    {
      type: "board" as ReportType,
      icon: Users,
      title: "Board Report",
      description: "Governance-focused report with board-level KPIs, risk appetite indicators, compliance scores per framework, and recommended board actions.",
      badge: "Board",
    },
    {
      type: "full_audit" as ReportType,
      icon: BookOpen,
      title: "Full Audit Report",
      description: "Complete audit-ready export of all controls, risks, tasks, and incidents in landscape format. Suitable for external audits and due diligence.",
      badge: "Landscape",
    },
  ];

  return (
    <div>
      {isDemo && <DemoBanner />}
      <GrcPageHeader title="Reports & Exports" description="Generate compliance reports, export data, and track your progress over time." />

      <div className="space-y-6">
        {/* PDF Reports */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue" />
              <div>
                <CardTitle className="text-base">PDF Reports</CardTitle>
                <CardDescription>Generate professional PDF reports for different audiences.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {PDF_REPORTS.map((r) => {
                const Icon = r.icon;
                const isGen = generating === r.type;
                return (
                  <div key={r.type} className="rounded-lg border p-4 flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-blue shrink-0 mt-0.5" />
                        <span className="text-sm font-semibold text-navy">{r.title}</span>
                      </div>
                      {r.badge && <Badge variant="secondary" className="text-xs shrink-0">{r.badge}</Badge>}
                    </div>
                    <p className="text-xs text-muted-foreground flex-1">{r.description}</p>
                    <Button
                      size="sm"
                      onClick={() => handleGenerate(r.type)}
                      disabled={generating !== null}
                      className="bg-blue hover:bg-blue/90 self-start"
                    >
                      {isGen ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : <Download className="mr-2 h-3 w-3" />}
                      {isGen ? "Generating…" : "Download PDF"}
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* CSV Exports */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Table className="h-5 w-5 text-blue" />
              <div>
                <CardTitle className="text-base">CSV Exports</CardTitle>
                <CardDescription>Export your data as CSV files for spreadsheets or other tools.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => { const c = getControlInstances(); const f = getFrameworkInstances(); const m: Record<string,string> = {}; f.forEach(fi => m[fi.id] = fi.name); exportControlsCSV(c, m); }}>
              <Download className="mr-2 h-4 w-4" /> Controls
            </Button>
            <Button variant="outline" onClick={() => exportRisksCSV(getRisks())}>
              <Download className="mr-2 h-4 w-4" /> Risks
            </Button>
            <Button variant="outline" onClick={() => exportTasksCSV(getTasks())}>
              <Download className="mr-2 h-4 w-4" /> Tasks
            </Button>
          </CardContent>
        </Card>

        {/* Compliance Snapshots */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue" />
                <div>
                  <CardTitle className="text-base">Compliance Snapshots</CardTitle>
                  <CardDescription>Track your compliance score over time.</CardDescription>
                </div>
              </div>
              <Button onClick={handleTakeSnapshot} size="sm" className="bg-blue hover:bg-blue/90">
                <Camera className="mr-2 h-4 w-4" /> Take Snapshot
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <ComplianceTrend snapshots={snapshots} />
            {snapshots.length > 0 && (
              <div className="mt-6 space-y-2">
                <h4 className="text-sm font-medium text-navy">Snapshot History</h4>
                {[...snapshots]
                  .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                  .map((snap) => (
                    <div key={snap.id} className="flex items-center justify-between rounded-lg border p-3">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className={snap.overall_score >= 80 ? "bg-green/10 text-green" : snap.overall_score >= 50 ? "bg-amber/10 text-amber" : "bg-red/10 text-red"}>
                          {Math.round(snap.overall_score)}%
                        </Badge>
                        <div>
                          <p className="text-sm text-navy">{snap.implemented} / {snap.total_controls} controls implemented</p>
                          <p className="text-xs text-muted-foreground">{new Date(snap.created_at).toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          {snap.framework_scores.map((f) => (
                            <Badge key={f.slug} variant="outline" className="text-xs">{f.name.split(" ")[0]}: {Math.round(f.score)}%</Badge>
                          ))}
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => { deleteSnapshot(snap.id); setSnapshots(getSnapshots()); }} className="h-7 w-7 text-muted-foreground hover:text-red">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

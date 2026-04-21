"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, Loader2, Save, FileText, Lightbulb, BookOpen,
  Sparkles, Star, CalendarClock, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { ControlStatusBadge } from "@/components/grc/ControlStatusBadge";
import { getControlById, updateControl, getEvidenceForControl } from "@/lib/grc/demo-store";
import { getControlDefinition } from "@/lib/grc/frameworks";
import { cn } from "@/lib/utils";
import type { ControlInstance, ControlStatus, Evidence } from "@/lib/grc/types";

const STATUS_OPTIONS: { value: ControlStatus; label: string }[] = [
  { value: "not_started", label: "Not Started" },
  { value: "in_progress", label: "In Progress" },
  { value: "implemented", label: "Implemented" },
  { value: "not_applicable", label: "Not Applicable" },
];

const MATURITY_LEVELS = [
  { level: 1, label: "Initial",    desc: "Ad-hoc, undocumented, reactive" },
  { level: 2, label: "Repeatable", desc: "Partially documented, inconsistently applied" },
  { level: 3, label: "Defined",    desc: "Fully documented, consistently followed" },
  { level: 4, label: "Managed",    desc: "Measured, monitored, and reported" },
  { level: 5, label: "Optimising", desc: "Continuously improved, best-in-class" },
];

export default function ControlDetailPage() {
  const params = useParams();
  const controlId = params["control-id"] as string;
  const { isLoading, isDemo, org } = useGrcAuth();
  const router = useRouter();

  const [control, setControl] = useState<ControlInstance | null>(null);
  const [evidence, setEvidence] = useState<Evidence[]>([]);
  const [status, setStatus] = useState<ControlStatus>("not_started");
  const [notes, setNotes] = useState("");
  const [reviewDate, setReviewDate] = useState("");
  const [maturity, setMaturity] = useState<number>(0);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // AI Guidance
  const [aiGuidance, setAiGuidance] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading) {
      const ctrl = getControlById(controlId);
      if (ctrl) {
        setControl(ctrl);
        setStatus(ctrl.status);
        setNotes(ctrl.implementation_notes);
        setReviewDate(ctrl.review_date?.slice(0, 10) ?? "");
        setMaturity((ctrl as ControlInstance & { maturity_level?: number }).maturity_level ?? 0);
        setEvidence(getEvidenceForControl(ctrl.id));
      }
    }
  }, [isLoading, controlId]);

  const definition = control ? getControlDefinition(control.definition_id) : null;

  function handleSave() {
    setSaving(true);
    updateControl(controlId, {
      status,
      implementation_notes: notes,
      review_date: reviewDate || null,
      ...(maturity > 0 && { maturity_level: maturity } as Partial<ControlInstance>),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    setControl((c) => (c ? { ...c, status, implementation_notes: notes } : c));
  }

  async function fetchAiGuidance() {
    if (!definition || !org) return;
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch("/api/grc/ai-guidance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          control_code: control?.code,
          control_title: definition.title,
          control_description: definition.description,
          plain_english: definition.plain_english,
          industry: org.industry,
          employee_count: org.employee_count,
          country: org.country,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setAiGuidance(data.guidance);
    } catch (e) {
      setAiError(e instanceof Error ? e.message : "Failed to load guidance");
    } finally {
      setAiLoading(false);
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue" />
      </div>
    );
  }

  if (!control || !definition) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Control not found.</p>
        <Link href="/grc/controls" className="mt-4 inline-flex items-center text-sm text-blue hover:underline">
          <ArrowLeft className="mr-1 h-4 w-4" /> Back to Controls
        </Link>
      </div>
    );
  }

  return (
    <div>
      {isDemo && <DemoBanner />}

      <Link href="/grc/controls" className="mb-4 inline-flex items-center text-sm text-muted-foreground hover:text-navy">
        <ArrowLeft className="mr-1 h-4 w-4" /> Back to Controls
      </Link>

      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="rounded bg-muted px-2.5 py-1 text-sm font-mono text-muted-foreground">{control.code}</span>
          <ControlStatusBadge status={control.status} />
          {maturity > 0 && (
            <span className="flex items-center gap-1 rounded-full bg-blue/10 px-2.5 py-0.5 text-xs font-medium text-blue">
              <Star className="h-3 w-3" /> Maturity L{maturity}
            </span>
          )}
        </div>
        <h2 className="text-2xl font-bold text-navy">{control.title}</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main */}
        <div className="lg:col-span-2 space-y-6">
          {/* Status & Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Implementation Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <select
                    id="status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ControlStatus)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="review_date">
                    <CalendarClock className="inline h-3.5 w-3.5 mr-1" />
                    Review Date
                  </Label>
                  <Input
                    id="review_date"
                    type="date"
                    value={reviewDate}
                    onChange={(e) => setReviewDate(e.target.value)}
                  />
                </div>
              </div>

              {/* Maturity */}
              <div className="space-y-2">
                <Label>Maturity Level <span className="text-muted-foreground text-xs">(CMM 1–5)</span></Label>
                <div className="flex gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setMaturity(0)}
                    className={cn("rounded-full border px-3 py-1 text-xs font-medium transition-colors", maturity === 0 ? "bg-muted border-muted-foreground/30 text-muted-foreground" : "border-border text-muted-foreground hover:border-blue/40")}
                  >
                    Not Assessed
                  </button>
                  {MATURITY_LEVELS.map(ml => (
                    <button
                      key={ml.level}
                      type="button"
                      onClick={() => setMaturity(ml.level)}
                      title={ml.desc}
                      className={cn("rounded-full border px-3 py-1 text-xs font-medium transition-colors", maturity === ml.level ? "bg-blue text-white border-blue" : "border-border text-muted-foreground hover:border-blue/40")}
                    >
                      L{ml.level} — {ml.label}
                    </button>
                  ))}
                </div>
                {maturity > 0 && (
                  <p className="text-xs text-muted-foreground">{MATURITY_LEVELS[maturity - 1].desc}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Implementation Notes</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe what you've done to implement this control, or note any blockers..."
                  rows={4}
                />
              </div>

              <div className="flex items-center gap-3">
                <Button onClick={handleSave} disabled={saving} className="bg-blue hover:bg-blue/90">
                  {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                  Save Changes
                </Button>
                {saved && <span className="text-sm text-green">Saved!</span>}
              </div>
            </CardContent>
          </Card>

          {/* AI Guidance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-blue" />
                  AI Implementation Guidance
                </span>
                {!aiGuidance && (
                  <Button
                    size="sm"
                    onClick={fetchAiGuidance}
                    disabled={aiLoading}
                    className="bg-blue hover:bg-blue/90"
                  >
                    {aiLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    {aiLoading ? "Generating…" : "Get AI Guidance"}
                  </Button>
                )}
                {aiGuidance && (
                  <button onClick={() => setAiGuidance(null)} className="text-muted-foreground hover:text-navy">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {aiError && (
                <p className="text-sm text-red-500">{aiError}</p>
              )}
              {aiLoading && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground py-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating tailored guidance for your business…
                </div>
              )}
              {aiGuidance ? (
                <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap text-sm leading-relaxed">
                  {aiGuidance}
                </div>
              ) : !aiLoading && !aiError && (
                <p className="text-sm text-muted-foreground">
                  Get step-by-step implementation guidance tailored to your industry ({org?.industry}),
                  size ({org?.employee_count} employees), and location. Powered by Claude AI.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Evidence */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Evidence ({evidence.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {evidence.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No evidence uploaded yet. Go to the Evidence Library to attach documents.
                </p>
              ) : (
                <div className="space-y-2">
                  {evidence.map((e) => (
                    <div key={e.id} className="flex items-center justify-between rounded-lg border p-3">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium text-navy">{e.title}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{new Date(e.created_at).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              )}
              <Link href="/grc/evidence" className="mt-3 inline-flex items-center text-sm text-blue hover:underline">
                Go to Evidence Library
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-amber" />
                What This Means
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{definition.plain_english}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-blue" />
                How to Implement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-line">{definition.guidance}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Estimated Effort</p>
                <p className="text-sm font-medium text-navy capitalize">{definition.effort_estimate.replace(/_/g, " ")}</p>
              </div>
              {definition.category && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Category</p>
                  <p className="text-sm font-medium text-navy">{definition.category}</p>
                </div>
              )}
              {control.review_date && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Next Review</p>
                  <p className={cn(
                    "text-sm font-medium",
                    new Date(control.review_date) < new Date() ? "text-red-500" : "text-navy"
                  )}>
                    {new Date(control.review_date).toLocaleDateString()}
                    {new Date(control.review_date) < new Date() && " (overdue)"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Plus,
  Loader2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { getRisks, addRisk, deleteRisk } from "@/lib/grc/demo-store";
import { computeRiskScore, getRiskLevel } from "@/lib/grc/scoring";
import type { Risk, RiskTreatment } from "@/lib/grc/types";

const RISK_CATEGORIES = [
  "operational",
  "financial",
  "legal",
  "reputational",
  "technical",
];

const TREATMENT_OPTIONS: { value: RiskTreatment; label: string }[] = [
  { value: "mitigate", label: "Mitigate" },
  { value: "accept", label: "Accept" },
  { value: "transfer", label: "Transfer" },
  { value: "avoid", label: "Avoid" },
];

const RISK_COLOURS: Record<string, string> = {
  low: "bg-green/10 text-green",
  medium: "bg-amber/10 text-amber",
  high: "bg-red/10 text-red",
  critical: "bg-red text-white",
};

export default function RisksPage() {
  const { isLoading, isDemo, org } = useGrcAuth();
  const [risks, setRisks] = useState<Risk[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "matrix">("list");

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("operational");
  const [likelihood, setLikelihood] = useState(3);
  const [impact, setImpact] = useState(3);
  const [treatment, setTreatment] = useState<RiskTreatment>("mitigate");
  const [treatmentPlan, setTreatmentPlan] = useState("");

  useEffect(() => {
    if (!isLoading) setRisks(getRisks());
  }, [isLoading]);

  function handleAdd() {
    if (!org || !title) return;
    const score = computeRiskScore(likelihood, impact);
    addRisk({
      org_id: org.id,
      title,
      description,
      category,
      likelihood,
      impact,
      inherent_score: score,
      treatment,
      treatment_plan: treatmentPlan,
      residual_likelihood: null,
      residual_impact: null,
      residual_score: null,
      owner_id: null,
      status: "open",
      review_date: null,
      linked_control_ids: [],
    });
    setRisks(getRisks());
    resetForm();
  }

  function handleDelete(id: string) {
    deleteRisk(id);
    setRisks(getRisks());
  }

  function resetForm() {
    setTitle("");
    setDescription("");
    setCategory("operational");
    setLikelihood(3);
    setImpact(3);
    setTreatment("mitigate");
    setTreatmentPlan("");
    setShowForm(false);
  }

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue" />
      </div>
    );
  }

  // Build 5x5 matrix data
  const matrixData: Record<string, Risk[]> = {};
  for (let l = 1; l <= 5; l++) {
    for (let i = 1; i <= 5; i++) {
      matrixData[`${l}-${i}`] = risks.filter(
        (r) => r.likelihood === l && r.impact === i
      );
    }
  }

  return (
    <div>
      {isDemo && <DemoBanner />}

      <GrcPageHeader
        title="Risk Register"
        description={`${risks.length} risks tracked.`}
        action={
          <div className="flex gap-2">
            <div className="flex rounded-lg border overflow-hidden">
              <button
                onClick={() => setViewMode("list")}
                className={`px-3 py-1.5 text-xs font-medium ${viewMode === "list" ? "bg-blue text-white" : "text-muted-foreground"}`}
              >
                List
              </button>
              <button
                onClick={() => setViewMode("matrix")}
                className={`px-3 py-1.5 text-xs font-medium ${viewMode === "matrix" ? "bg-blue text-white" : "text-muted-foreground"}`}
              >
                Matrix
              </button>
            </div>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue hover:bg-blue/90"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Risk
            </Button>
          </div>
        }
      />

      {/* Add Risk Form */}
      {showForm && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">New Risk</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="risk-title">Title *</Label>
                <Input
                  id="risk-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Data breach via phishing attack"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="risk-desc">Description</Label>
                <Textarea
                  id="risk-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the risk scenario..."
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {RISK_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c.charAt(0).toUpperCase() + c.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Treatment</Label>
                <select
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value as RiskTreatment)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {TREATMENT_OPTIONS.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Likelihood (1-5): {likelihood}</Label>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={likelihood}
                  onChange={(e) => setLikelihood(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Rare</span>
                  <span>Almost Certain</span>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Impact (1-5): {impact}</Label>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={impact}
                  onChange={(e) => setImpact(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Insignificant</span>
                  <span>Catastrophic</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button onClick={handleAdd} disabled={!title} className="bg-blue hover:bg-blue/90">
                Add Risk
              </Button>
              <Button variant="outline" onClick={resetForm}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Matrix View */}
      {viewMode === "matrix" && (
        <Card className="mb-6 overflow-x-auto">
          <CardContent className="p-6">
            <div className="min-w-[500px]">
              <div className="text-center text-xs font-medium text-muted-foreground mb-2">
                Impact &rarr;
              </div>
              <div className="grid grid-cols-6 gap-1">
                {/* Header row */}
                <div />
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="text-center text-xs font-medium text-muted-foreground p-1">
                    {i}
                  </div>
                ))}

                {/* Matrix rows (likelihood 5 to 1, top to bottom) */}
                {[5, 4, 3, 2, 1].map((l) => (
                  <>
                    <div key={`label-${l}`} className="text-right text-xs font-medium text-muted-foreground p-1 flex items-center justify-end">
                      {l}
                    </div>
                    {[1, 2, 3, 4, 5].map((i) => {
                      const score = l * i;
                      const level = getRiskLevel(score);
                      const cellRisks = matrixData[`${l}-${i}`] || [];
                      return (
                        <div
                          key={`${l}-${i}`}
                          className={`rounded p-2 min-h-[50px] text-center text-xs ${
                            level === "critical"
                              ? "bg-red/20"
                              : level === "high"
                                ? "bg-red/10"
                                : level === "medium"
                                  ? "bg-amber/10"
                                  : "bg-green/10"
                          }`}
                        >
                          {cellRisks.length > 0 && (
                            <span className="font-bold">{cellRisks.length}</span>
                          )}
                        </div>
                      );
                    })}
                  </>
                ))}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                &uarr; Likelihood
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* List View */}
      {risks.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <AlertTriangle className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">
              No Risks Registered
            </h3>
            <p className="text-sm text-muted-foreground mb-4 max-w-md">
              Start documenting business risks to track and manage them
              effectively.
            </p>
            <Button
              onClick={() => setShowForm(true)}
              className="bg-blue hover:bg-blue/90"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Your First Risk
            </Button>
          </CardContent>
        </Card>
      ) : (
        viewMode === "list" && (
          <div className="space-y-2">
            {risks.map((risk) => {
              const level = getRiskLevel(risk.inherent_score);
              return (
                <Card key={risk.id} className="transition-shadow hover:shadow-sm">
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <Badge
                        variant="secondary"
                        className={RISK_COLOURS[level]}
                      >
                        {risk.inherent_score}
                      </Badge>
                      <div className="min-w-0">
                        <span className="text-sm font-medium text-navy block truncate">
                          {risk.title}
                        </span>
                        <span className="text-xs text-muted-foreground capitalize">
                          {risk.category} &middot; {risk.treatment}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="capitalize">
                        {level}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(risk.id)}
                        className="h-8 w-8 text-muted-foreground hover:text-red"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )
      )}
    </div>
  );
}

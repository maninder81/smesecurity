import type { ControlStatus, ControlInstance } from "./types";

const STATUS_WEIGHT: Record<ControlStatus, number> = {
  not_started: 0,
  in_progress: 0.5,
  implemented: 1,
  not_applicable: -1, // excluded from denominator
};

/**
 * Compute compliance score for a single framework (0-100).
 * not_applicable controls are excluded from the calculation.
 */
export function computeFrameworkScore(controls: ControlInstance[]): number {
  const applicable = controls.filter((c) => c.status !== "not_applicable");
  if (applicable.length === 0) return 0;

  const earned = applicable.reduce(
    (sum, c) => sum + STATUS_WEIGHT[c.status],
    0
  );

  return Math.round((earned / applicable.length) * 100);
}

/**
 * Compute weighted overall compliance score across all frameworks (0-100).
 * Weighted by number of applicable controls in each framework.
 */
export function computeOverallScore(
  frameworkScores: { score: number; controlCount: number }[]
): number {
  const totalControls = frameworkScores.reduce(
    (s, f) => s + f.controlCount,
    0
  );
  if (totalControls === 0) return 0;

  const weightedSum = frameworkScores.reduce(
    (s, f) => s + f.score * f.controlCount,
    0
  );

  return Math.round(weightedSum / totalControls);
}

/**
 * Count controls by status.
 */
export function countByStatus(controls: ControlInstance[]) {
  return {
    total: controls.length,
    implemented: controls.filter((c) => c.status === "implemented").length,
    in_progress: controls.filter((c) => c.status === "in_progress").length,
    not_started: controls.filter((c) => c.status === "not_started").length,
    not_applicable: controls.filter((c) => c.status === "not_applicable").length,
  };
}

/**
 * Compute risk score from likelihood (1-5) and impact (1-5).
 */
export function computeRiskScore(
  likelihood: number,
  impact: number
): number {
  return likelihood * impact;
}

/**
 * Get risk level label from inherent score.
 */
export function getRiskLevel(
  score: number
): "low" | "medium" | "high" | "critical" {
  if (score <= 4) return "low";
  if (score <= 9) return "medium";
  if (score <= 15) return "high";
  return "critical";
}

/**
 * Get risk level colour for styling.
 */
export function getRiskColour(level: "low" | "medium" | "high" | "critical"): string {
  switch (level) {
    case "low":
      return "text-green";
    case "medium":
      return "text-amber";
    case "high":
      return "text-red";
    case "critical":
      return "text-red";
  }
}

/**
 * Score colour for compliance percentage.
 */
export function getScoreColour(score: number): string {
  if (score >= 80) return "text-green";
  if (score >= 50) return "text-amber";
  return "text-red";
}

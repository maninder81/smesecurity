"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreRing } from "@/components/tools/ScoreRing";

interface ComplianceScoreCardProps {
  score: number;
  label?: string;
}

export function ComplianceScoreCard({
  score,
  label = "Overall Compliance",
}: ComplianceScoreCardProps) {
  const grade =
    score >= 90
      ? "A"
      : score >= 80
        ? "B"
        : score >= 60
          ? "C"
          : score >= 40
            ? "D"
            : "F";

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {label}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-center justify-center pb-6">
        <ScoreRing score={score} maxScore={100} size={160} label="Score" grade={grade} />
      </CardContent>
    </Card>
  );
}

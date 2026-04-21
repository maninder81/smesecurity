"use client";

import type { ComplianceSnapshot } from "@/lib/grc/types";

interface ComplianceTrendProps {
  snapshots: ComplianceSnapshot[];
}

export function ComplianceTrend({ snapshots }: ComplianceTrendProps) {
  if (snapshots.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-6">
        No snapshots yet. Take your first snapshot to start tracking progress.
      </p>
    );
  }

  const sorted = [...snapshots].sort(
    (a, b) =>
      new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );

  const width = 400;
  const height = 120;
  const padX = 40;
  const padY = 20;
  const chartW = width - padX * 2;
  const chartH = height - padY * 2;

  // Build points
  const points = sorted.map((s, i) => {
    const x = padX + (sorted.length === 1 ? chartW / 2 : (i / (sorted.length - 1)) * chartW);
    const y = padY + chartH - (s.overall_score / 100) * chartH;
    return { x, y, score: s.overall_score, date: s.created_at };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");

  // Gradient fill area
  const areaPath = [
    `M ${points[0].x} ${padY + chartH}`,
    ...points.map((p) => `L ${p.x} ${p.y}`),
    `L ${points[points.length - 1].x} ${padY + chartH}`,
    "Z",
  ].join(" ");

  function getColour(score: number): string {
    if (score >= 80) return "#10B981"; // green
    if (score >= 50) return "#F59E0B"; // amber
    return "#EF4444"; // red
  }

  const latestScore = sorted[sorted.length - 1].overall_score;
  const lineColour = getColour(latestScore);

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((val) => {
          const y = padY + chartH - (val / 100) * chartH;
          return (
            <g key={val}>
              <line
                x1={padX}
                y1={y}
                x2={padX + chartW}
                y2={y}
                stroke="#e5e7eb"
                strokeWidth="0.5"
                strokeDasharray="3,3"
              />
              <text
                x={padX - 5}
                y={y + 3}
                textAnchor="end"
                fontSize="8"
                fill="#9ca3af"
              >
                {val}%
              </text>
            </g>
          );
        })}

        {/* Area fill */}
        <path d={areaPath} fill={lineColour} opacity="0.1" />

        {/* Line */}
        <polyline
          points={polyline}
          fill="none"
          stroke={lineColour}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r="3.5"
              fill="white"
              stroke={lineColour}
              strokeWidth="2"
            />
            {/* Show score on hover via title */}
            <title>
              {`${Math.round(p.score)}% — ${new Date(p.date).toLocaleDateString()}`}
            </title>
          </g>
        ))}

        {/* Date labels for first and last */}
        {sorted.length > 1 && (
          <>
            <text
              x={points[0].x}
              y={height - 2}
              textAnchor="start"
              fontSize="7"
              fill="#9ca3af"
            >
              {new Date(sorted[0].created_at).toLocaleDateString()}
            </text>
            <text
              x={points[points.length - 1].x}
              y={height - 2}
              textAnchor="end"
              fontSize="7"
              fill="#9ca3af"
            >
              {new Date(
                sorted[sorted.length - 1].created_at
              ).toLocaleDateString()}
            </text>
          </>
        )}
      </svg>
    </div>
  );
}

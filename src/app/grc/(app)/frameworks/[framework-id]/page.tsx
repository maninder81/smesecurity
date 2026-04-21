"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { ControlStatusBadge } from "@/components/grc/ControlStatusBadge";
import { ComplianceScoreCard } from "@/components/grc/ComplianceScoreCard";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { useGrcAuth } from "@/lib/grc/auth-context";
import {
  getFrameworkInstances,
  getControlsByFramework,
} from "@/lib/grc/demo-store";
import {
  getFramework,
  getControlsForFramework,
  getControlDefinition,
} from "@/lib/grc/frameworks";
import { computeFrameworkScore, countByStatus } from "@/lib/grc/scoring";
import type { ControlInstance } from "@/lib/grc/types";

export default function FrameworkDetailPage() {
  const params = useParams();
  const frameworkSlug = params["framework-id"] as string;
  const { isLoading, isDemo } = useGrcAuth();

  const [controls, setControls] = useState<ControlInstance[]>([]);
  const [score, setScore] = useState(0);

  const frameworkDef = getFramework(frameworkSlug);

  useEffect(() => {
    if (!isLoading && frameworkDef) {
      const instances = getFrameworkInstances();
      const inst = instances.find((i) => i.definition_slug === frameworkSlug);
      if (inst) {
        const ctrls = getControlsByFramework(inst.id);
        setControls(ctrls);
        setScore(computeFrameworkScore(ctrls));
      }
    }
  }, [isLoading, frameworkSlug, frameworkDef]);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue" />
      </div>
    );
  }

  if (!frameworkDef) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Framework not found.</p>
        <Link
          href="/grc/frameworks"
          className="mt-4 inline-flex items-center text-sm text-blue hover:underline"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Back to Frameworks
        </Link>
      </div>
    );
  }

  // Group controls by category
  const controlDefs = getControlsForFramework(frameworkSlug);
  const categories: string[] = [];
  const seen = new Set<string>();
  for (const cd of controlDefs) {
    if (!seen.has(cd.category)) {
      seen.add(cd.category);
      categories.push(cd.category);
    }
  }

  const counts = countByStatus(controls);

  return (
    <div>
      {isDemo && <DemoBanner />}

      <Link
        href="/grc/frameworks"
        className="mb-4 inline-flex items-center text-sm text-muted-foreground hover:text-navy"
      >
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back to Frameworks
      </Link>

      <GrcPageHeader
        title={frameworkDef.name}
        description={frameworkDef.description}
      />

      {/* Score + Stats */}
      <div className="grid gap-6 sm:grid-cols-4 mb-8">
        <ComplianceScoreCard score={score} label="Framework Score" />
        <Card>
          <CardContent className="flex flex-col items-center justify-center h-full p-5 text-center">
            <p className="text-3xl font-bold text-navy">{counts.total}</p>
            <p className="text-sm text-muted-foreground">Total Controls</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center justify-center h-full p-5 text-center">
            <p className="text-3xl font-bold text-green">{counts.implemented}</p>
            <p className="text-sm text-muted-foreground">Implemented</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center justify-center h-full p-5 text-center">
            <p className="text-3xl font-bold text-amber">{counts.in_progress}</p>
            <p className="text-sm text-muted-foreground">In Progress</p>
          </CardContent>
        </Card>
      </div>

      {/* Controls by Category */}
      <div className="space-y-8">
        {categories.map((category) => {
          const catControls = controls.filter((c) => {
            const def = getControlDefinition(c.definition_id);
            return def?.category === category;
          });

          return (
            <div key={category}>
              <h3 className="text-base font-semibold text-navy mb-3">
                {category}
              </h3>
              <div className="space-y-2">
                {catControls.map((control) => (
                  <Link
                    key={control.id}
                    href={`/grc/controls/${control.id}`}
                  >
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
                        <ControlStatusBadge status={control.status} />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Shield, Plus, Loader2, Globe, BookOpen, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { FrameworkProgressCard } from "@/components/grc/FrameworkProgressCard";
import {
  getFrameworkInstances,
  getControlsByFramework,
  activateFramework,
  getScfInterests,
  setScfInterests,
} from "@/lib/grc/demo-store";
import { ALL_FRAMEWORKS, getFramework } from "@/lib/grc/frameworks";
import { computeFrameworkScore, countByStatus } from "@/lib/grc/scoring";
import type { FrameworkProgress } from "@/lib/grc/types";

export default function FrameworksPage() {
  const { isLoading, isDemo, org } = useGrcAuth();
  const router = useRouter();
  const [progress, setProgress] = useState<FrameworkProgress[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [scfInterestCount, setScfInterestCount] = useState(0);
  const [showScfBanner, setShowScfBanner] = useState(false);

  function loadData() {
    const instances = getFrameworkInstances();
    const result: FrameworkProgress[] = [];

    for (const inst of instances) {
      const controls = getControlsByFramework(inst.id);
      const counts = countByStatus(controls);
      const fw = getFramework(inst.definition_slug);

      result.push({
        framework_instance_id: inst.id,
        framework_slug: inst.definition_slug,
        framework_name: fw?.name ?? inst.name,
        total_controls: counts.total,
        implemented: counts.implemented,
        in_progress: counts.in_progress,
        not_started: counts.not_started,
        not_applicable: counts.not_applicable,
        score: computeFrameworkScore(controls),
      });
    }

    setProgress(result);
  }

  useEffect(() => {
    if (!isLoading) {
      loadData();
      const interests = getScfInterests();
      if (interests.length > 0) {
        setScfInterestCount(interests.length);
        setShowScfBanner(true);
      }
    }
  }, [isLoading]);

  function handleActivate(slug: string) {
    if (!org) return;
    const fw = ALL_FRAMEWORKS.find((f) => f.slug === slug);
    if (fw) {
      activateFramework(org.id, slug, fw.name);
      loadData();
      setShowAdd(false);
    }
  }

  const activeSlugs = progress.map((p) => p.framework_slug);
  const availableFrameworks = ALL_FRAMEWORKS.filter(
    (f) => !activeSlugs.includes(f.slug)
  );

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue" />
      </div>
    );
  }

  return (
    <div>
      {isDemo && <DemoBanner />}

      {/* SCF Interests Banner — shown when user selected SCF frameworks during onboarding */}
      {showScfBanner && scfInterestCount > 0 && (
        <div className="mb-4 flex items-center justify-between gap-4 rounded-lg border border-blue/20 bg-blue/5 px-4 py-3">
          <div className="flex items-center gap-3">
            <BookOpen className="h-4 w-4 text-blue shrink-0" />
            <p className="text-sm text-navy">
              You selected{" "}
              <strong>{scfInterestCount} regulatory standard{scfInterestCount !== 1 ? "s" : ""}</strong>{" "}
              to explore. Browse them in the{" "}
              <Link
                href="/grc/frameworks/marketplace"
                className="text-blue font-medium hover:underline"
              >
                SCF Framework Library
              </Link>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setShowScfBanner(false);
              setScfInterests([]);
            }}
            className="text-muted-foreground hover:text-navy shrink-0"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <GrcPageHeader
        title="Frameworks"
        description="Manage your active compliance frameworks and track progress."
        action={
          <div className="flex items-center gap-2">
            <Link href="/grc/frameworks/marketplace">
              <Button variant="outline" size="sm">
                <Globe className="mr-2 h-4 w-4" />
                Browse 261 Frameworks
              </Button>
            </Link>
            {availableFrameworks.length > 0 && (
              <Button
                onClick={() => setShowAdd(!showAdd)}
                className="bg-blue hover:bg-blue/90"
                size="sm"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Framework
              </Button>
            )}
          </div>
        }
      />

      {/* Add Framework Panel */}
      {showAdd && (
        <div className="mb-8 rounded-lg border bg-card p-6">
          <h3 className="text-base font-semibold text-navy mb-4">
            Available Frameworks
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {availableFrameworks.map((fw) => (
              <Card key={fw.slug}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-navy">
                        {fw.name}
                      </h4>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {fw.description}
                      </p>
                      <span className="mt-2 inline-block rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                        {fw.region === "global"
                          ? "Global"
                          : fw.region.toUpperCase()}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleActivate(fw.slug)}
                      className="shrink-0 ml-3"
                    >
                      Activate
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Active Frameworks */}
      {progress.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <Shield className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">
              No Frameworks Active
            </h3>
            <p className="text-sm text-muted-foreground mb-4 max-w-md">
              Activate a compliance framework to start tracking your security
              controls.
            </p>
            <Button
              onClick={() => setShowAdd(true)}
              className="bg-blue hover:bg-blue/90"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Your First Framework
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {progress.map((fp) => (
            <FrameworkProgressCard
              key={fp.framework_instance_id}
              framework={fp}
            />
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Plus,
  Loader2,
  FileText,
  Trash2,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { PolicyStatusBadge } from "@/components/grc/PolicyStatusBadge";
import {
  getPolicies,
  addPolicy,
  deletePolicy,
} from "@/lib/grc/demo-store";
import { POLICY_TEMPLATES } from "@/lib/grc/policies/templates";
import type { Policy, PolicyStatus } from "@/lib/grc/types";

const STATUS_TABS: { label: string; value: PolicyStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Active", value: "active" },
  { label: "Archived", value: "archived" },
];

export default function PoliciesPage() {
  const { isLoading, isDemo, org } = useGrcAuth();
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [statusFilter, setStatusFilter] = useState<PolicyStatus | "all">("all");
  const [showTemplates, setShowTemplates] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setPolicies(getPolicies());
    }
  }, [isLoading]);

  function handleCreateBlank() {
    if (!org) return;
    const newPolicy = addPolicy({
      org_id: org.id,
      template_id: null,
      title: "Untitled Policy",
      content: "# New Policy\n\nStart writing your policy here...",
      status: "draft",
      version: 1,
      approved_by: null,
      approved_at: null,
      linked_control_ids: [],
    });
    setPolicies(getPolicies());
    // Navigate to editor
    window.location.href = `/grc/policies/${newPolicy.id}`;
  }

  function handleCreateFromTemplate(templateId: string) {
    if (!org) return;
    const template = POLICY_TEMPLATES.find((t) => t.id === templateId);
    if (!template) return;

    const newPolicy = addPolicy({
      org_id: org.id,
      template_id: template.id,
      title: template.title,
      content: template.content,
      status: "draft",
      version: 1,
      approved_by: null,
      approved_at: null,
      linked_control_ids: [],
    });
    setPolicies(getPolicies());
    window.location.href = `/grc/policies/${newPolicy.id}`;
  }

  function handleDelete(id: string) {
    deletePolicy(id);
    setPolicies(getPolicies());
  }

  const filtered =
    statusFilter === "all"
      ? policies
      : policies.filter((p) => p.status === statusFilter);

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

      <GrcPageHeader
        title="Policies"
        description={`${policies.length} polic${policies.length === 1 ? "y" : "ies"} across your organisation.`}
        action={
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCreateBlank}>
              <Plus className="mr-2 h-4 w-4" />
              Blank Policy
            </Button>
            <Button
              onClick={() => setShowTemplates(!showTemplates)}
              className="bg-blue hover:bg-blue/90"
            >
              <BookOpen className="mr-2 h-4 w-4" />
              From Template
            </Button>
          </div>
        }
      />

      {/* Template Picker */}
      {showTemplates && (
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="text-sm font-semibold text-navy mb-3">
              Choose a Template
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {POLICY_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => handleCreateFromTemplate(tpl.id)}
                  className="rounded-lg border border-border p-3 text-left transition-colors hover:border-blue/50 hover:bg-blue/5"
                >
                  <div className="flex items-start gap-2">
                    <FileText className="h-4 w-4 text-blue mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-navy truncate">
                        {tpl.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                        {tpl.description}
                      </p>
                      <Badge
                        variant="outline"
                        className="mt-2 text-xs"
                      >
                        {tpl.category}
                      </Badge>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Status Filter Tabs */}
      <div className="flex gap-1 mb-4 rounded-lg bg-muted p-1 w-fit">
        {STATUS_TABS.map((tab) => {
          const count =
            tab.value === "all"
              ? policies.length
              : policies.filter((p) => p.status === tab.value).length;
          return (
            <button
              key={tab.value}
              onClick={() => setStatusFilter(tab.value)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                statusFilter === tab.value
                  ? "bg-background text-navy shadow-sm"
                  : "text-muted-foreground hover:text-navy"
              }`}
            >
              {tab.label}
              {count > 0 && (
                <span className="ml-1.5 text-xs opacity-70">({count})</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Policy List */}
      {filtered.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <BookOpen className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">
              {policies.length === 0
                ? "No Policies Yet"
                : "No Matching Policies"}
            </h3>
            <p className="text-sm text-muted-foreground mb-4 max-w-md">
              {policies.length === 0
                ? "Create policies from our templates or start from scratch to document your security practices."
                : "No policies match the selected filter. Try a different status."}
            </p>
            {policies.length === 0 && (
              <Button
                onClick={() => setShowTemplates(true)}
                className="bg-blue hover:bg-blue/90"
              >
                <BookOpen className="mr-2 h-4 w-4" />
                Browse Templates
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {filtered
            .sort(
              (a, b) =>
                new Date(b.updated_at).getTime() -
                new Date(a.updated_at).getTime()
            )
            .map((policy) => (
              <Card
                key={policy.id}
                className="transition-shadow hover:shadow-sm"
              >
                <CardContent className="flex items-center justify-between p-4">
                  <Link
                    href={`/grc/policies/${policy.id}`}
                    className="flex items-center gap-3 min-w-0 flex-1"
                  >
                    <div className="rounded-lg bg-blue/10 p-2">
                      <FileText className="h-4 w-4 text-blue" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-navy truncate">
                        {policy.title}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <PolicyStatusBadge status={policy.status} />
                        <span className="text-xs text-muted-foreground">
                          v{policy.version}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {new Date(policy.updated_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(policy.id)}
                    className="h-8 w-8 text-muted-foreground hover:text-red shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
        </div>
      )}
    </div>
  );
}

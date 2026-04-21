"use client";

import { useEffect, useState } from "react";
import {
  Settings,
  Loader2,
  Building2,
  Users,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import {
  getOrg,
  setOrg,
  getTeamMembers,
  getFrameworkInstances,
  getControlInstances,
  clearAllDemoData,
} from "@/lib/grc/demo-store";
import { getFramework } from "@/lib/grc/frameworks";
import { COUNTRIES } from "@/lib/grc/regions";
import type {
  Organisation,
  TeamMember,
  FrameworkInstance,
  IndustryType,
  EmployeeRange,
} from "@/lib/grc/types";

const INDUSTRIES: { value: IndustryType; label: string }[] = [
  { value: "healthcare", label: "Healthcare" },
  { value: "finance", label: "Finance" },
  { value: "retail", label: "Retail" },
  { value: "professional_services", label: "Professional Services" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "technology", label: "Technology" },
  { value: "education", label: "Education" },
  { value: "government", label: "Government" },
  { value: "legal", label: "Legal" },
  { value: "hospitality", label: "Hospitality" },
  { value: "construction", label: "Construction" },
  { value: "other", label: "Other" },
];

const EMPLOYEE_RANGES: { value: EmployeeRange; label: string }[] = [
  { value: "1-5", label: "1–5 employees" },
  { value: "6-20", label: "6–20 employees" },
  { value: "21-50", label: "21–50 employees" },
  { value: "51-200", label: "51–200 employees" },
  { value: "200+", label: "200+ employees" },
];

export default function SettingsPage() {
  const { isLoading, isDemo, org, user } = useGrcAuth();
  const [orgData, setOrgData] = useState<Organisation | null>(null);
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [frameworks, setFrameworks] = useState<FrameworkInstance[]>([]);
  const [controlCounts, setControlCounts] = useState<Record<string, number>>(
    {}
  );
  const [saved, setSaved] = useState(false);

  // Editable fields
  const [orgName, setOrgName] = useState("");
  const [industry, setIndustry] = useState<IndustryType>("other");
  const [employeeCount, setEmployeeCount] = useState<EmployeeRange>("1-5");
  const [domain, setDomain] = useState("");

  useEffect(() => {
    if (!isLoading) {
      const currentOrg = getOrg();
      setOrgData(currentOrg);
      setMembers(getTeamMembers());
      setFrameworks(getFrameworkInstances());

      if (currentOrg) {
        setOrgName(currentOrg.name);
        setIndustry(currentOrg.industry);
        setEmployeeCount(currentOrg.employee_count);
        setDomain(currentOrg.primary_domain ?? "");
      }

      // Count controls per framework
      const controls = getControlInstances();
      const counts: Record<string, number> = {};
      for (const c of controls) {
        counts[c.framework_instance_id] =
          (counts[c.framework_instance_id] || 0) + 1;
      }
      setControlCounts(counts);
    }
  }, [isLoading]);

  function handleSaveOrg() {
    if (!orgData) return;
    const updated: Organisation = {
      ...orgData,
      name: orgName,
      industry,
      employee_count: employeeCount,
      primary_domain: domain || null,
      updated_at: new Date().toISOString(),
    };
    setOrg(updated);
    setOrgData(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleResetDemo() {
    if (
      !window.confirm(
        "This will clear ALL demo data including your organisation, frameworks, controls, risks, tasks, and evidence. Are you sure?"
      )
    ) {
      return;
    }
    clearAllDemoData();
    window.location.href = "/grc";
  }

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue" />
      </div>
    );
  }

  const country = COUNTRIES.find((c) => c.code === orgData?.country);

  return (
    <div>
      {isDemo && <DemoBanner />}

      <GrcPageHeader
        title="Settings"
        description="Manage your organisation profile, team, and frameworks."
      />

      <div className="space-y-6">
        {/* Organisation Profile */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-blue" />
              <div>
                <CardTitle className="text-base">Organisation Profile</CardTitle>
                <CardDescription>
                  Update your organisation details.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="org-name">Organisation Name</Label>
                <Input
                  id="org-name"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="Your organisation name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="org-domain">Primary Domain</Label>
                <Input
                  id="org-domain"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="example.com"
                />
              </div>
              <div className="space-y-2">
                <Label>Industry</Label>
                <select
                  value={industry}
                  onChange={(e) =>
                    setIndustry(e.target.value as IndustryType)
                  }
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {INDUSTRIES.map((i) => (
                    <option key={i.value} value={i.value}>
                      {i.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Employee Count</Label>
                <select
                  value={employeeCount}
                  onChange={(e) =>
                    setEmployeeCount(e.target.value as EmployeeRange)
                  }
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {EMPLOYEE_RANGES.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Country</Label>
                <Input
                  value={
                    country
                      ? `${country.flag} ${country.name}`
                      : orgData?.country ?? "—"
                  }
                  disabled
                  className="bg-muted"
                />
                <p className="text-xs text-muted-foreground">
                  Country is set during onboarding and determines your region.
                </p>
              </div>
              <div className="space-y-2">
                <Label>Plan</Label>
                <div className="flex h-10 items-center">
                  <Badge
                    variant="secondary"
                    className="bg-blue/10 text-blue capitalize"
                  >
                    {orgData?.plan ?? "free"}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <Button
                onClick={handleSaveOrg}
                disabled={!orgName}
                className="bg-blue hover:bg-blue/90"
              >
                Save Changes
              </Button>
              {saved && (
                <span className="text-sm text-green font-medium">
                  ✓ Saved
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Team Members */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue" />
              <div>
                <CardTitle className="text-base">Team Members</CardTitle>
                <CardDescription>
                  People who have access to this GRC workspace.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {user && (
              <div className="divide-y">
                {/* Current user (always shown) */}
                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium text-navy">
                      {user.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                  <Badge variant="secondary" className="bg-blue/10 text-blue">
                    Owner
                  </Badge>
                </div>

                {/* Additional members */}
                {members
                  .filter((m) => m.user_id !== user.id)
                  .map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-navy">
                          {member.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {member.email}
                        </p>
                      </div>
                      <Badge variant="outline" className="capitalize">
                        {member.role}
                      </Badge>
                    </div>
                  ))}
              </div>
            )}
            <p className="text-xs text-muted-foreground mt-4">
              Team management with invitations is available when connected to
              Supabase.
            </p>
          </CardContent>
        </Card>

        {/* Active Frameworks */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-blue" />
              <div>
                <CardTitle className="text-base">Active Frameworks</CardTitle>
                <CardDescription>
                  Compliance frameworks enabled for your organisation.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {frameworks.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No frameworks activated yet. Go to the Frameworks page to get
                started.
              </p>
            ) : (
              <div className="divide-y">
                {frameworks.map((fi) => {
                  const def = getFramework(fi.definition_slug);
                  return (
                    <div
                      key={fi.id}
                      className="flex items-center justify-between py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-navy">
                          {fi.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {def?.version ?? "—"} &middot;{" "}
                          {controlCounts[fi.id] ?? 0} controls
                        </p>
                      </div>
                      <Badge
                        variant="secondary"
                        className={
                          fi.is_active
                            ? "bg-green/10 text-green"
                            : "bg-muted text-muted-foreground"
                        }
                      >
                        {fi.is_active ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Danger Zone */}
        {isDemo && (
          <Card className="border-red/30">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Trash2 className="h-5 w-5 text-red" />
                <div>
                  <CardTitle className="text-base text-red">
                    Danger Zone
                  </CardTitle>
                  <CardDescription>
                    Irreversible actions for your demo workspace.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Reset all demo data and start fresh. This will delete your
                organisation, frameworks, controls, evidence, risks, and tasks
                from localStorage.
              </p>
              <Button
                variant="outline"
                onClick={handleResetDemo}
                className="border-red text-red hover:bg-red/10"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Reset All Demo Data
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

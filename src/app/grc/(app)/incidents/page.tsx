"use client";

import { useState, useEffect } from "react";
import { AlertOctagon, Plus, X, Clock, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { getIncidents, addIncident, updateIncident, deleteIncident } from "@/lib/grc/demo-store";
import { cn } from "@/lib/utils";
import type { Incident, IncidentSeverity, IncidentStatus } from "@/lib/grc/types";

const SEV_COLOUR: Record<IncidentSeverity, string> = {
  low:      "bg-green/10 text-green-700 border-green/20",
  medium:   "bg-amber-50 text-amber-700 border-amber-200",
  high:     "bg-orange-50 text-orange-700 border-orange-200",
  critical: "bg-red-50 text-red-700 border-red-200",
};

const STATUS_COLOUR: Record<IncidentStatus, string> = {
  open:          "bg-red-50 text-red-700",
  investigating: "bg-amber-50 text-amber-700",
  contained:     "bg-blue/10 text-blue",
  resolved:      "bg-green/10 text-green-700",
  closed:        "bg-muted text-muted-foreground",
};

const CATEGORIES = [
  "data_breach", "ransomware", "phishing", "insider_threat",
  "system_outage", "ddos", "malware", "unauthorised_access", "other",
];

const EMPTY: Omit<Incident, "id" | "created_at" | "updated_at"> = {
  org_id: "",
  title: "",
  description: "",
  severity: "medium",
  status: "open",
  category: "other",
  affected_systems: [],
  linked_control_ids: [],
  linked_risk_ids: [],
  detected_at: new Date().toISOString().slice(0, 16),
  contained_at: null,
  resolved_at: null,
  root_cause: null,
  lessons_learned: null,
  notifiable: false,
  notification_deadline: null,
};

export default function IncidentsPage() {
  const { isLoading, isDemo, org } = useGrcAuth();
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [affected, setAffected] = useState("");

  useEffect(() => {
    if (!isLoading) setIncidents(getIncidents());
  }, [isLoading]);

  function handleAdd() {
    if (!form.title || !org) return;
    const systems = affected.split(",").map(s => s.trim()).filter(Boolean);
    const inc = addIncident({ ...form, org_id: org.id, affected_systems: systems });
    setIncidents(getIncidents());
    setShowForm(false);
    setForm(EMPTY);
    setAffected("");
    setExpanded(inc.id);
  }

  function handleStatus(id: string, status: IncidentStatus) {
    const updates: Partial<Incident> = { status };
    if (status === "contained") updates.contained_at = new Date().toISOString();
    if (status === "resolved") updates.resolved_at = new Date().toISOString();
    updateIncident(id, updates);
    setIncidents(getIncidents());
  }

  function handleDelete(id: string) {
    deleteIncident(id);
    setIncidents(getIncidents());
  }

  const open = incidents.filter(i => !["resolved","closed"].includes(i.status));
  const closed = incidents.filter(i => ["resolved","closed"].includes(i.status));

  if (isLoading) return null;

  return (
    <div>
      {isDemo && <DemoBanner />}
      <GrcPageHeader
        title="Incident Log"
        description="Track and manage security incidents, breaches, and notifiable events."
        action={
          <Button onClick={() => setShowForm(!showForm)} className="bg-blue hover:bg-blue/90" size="sm">
            <Plus className="mr-2 h-4 w-4" /> Log Incident
          </Button>
        }
      />

      {/* Form */}
      {showForm && (
        <Card className="mb-6">
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-navy">New Security Incident</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2 space-y-1.5">
                <Label>Title *</Label>
                <Input value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} placeholder="Brief description of the incident" />
              </div>
              <div className="space-y-1.5">
                <Label>Severity</Label>
                <select value={form.severity} onChange={e => setForm(f => ({...f, severity: e.target.value as IncidentSeverity}))} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  {(["low","medium","high","critical"] as IncidentSeverity[]).map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>Category</Label>
                <select value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  {CATEGORIES.map(c => <option key={c} value={c}>{c.replace(/_/g," ")}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>Detected At</Label>
                <Input type="datetime-local" value={form.detected_at} onChange={e => setForm(f => ({...f, detected_at: e.target.value}))} />
              </div>
              <div className="space-y-1.5">
                <Label>Affected Systems <span className="text-muted-foreground text-xs">(comma-separated)</span></Label>
                <Input value={affected} onChange={e => setAffected(e.target.value)} placeholder="Email server, CRM, Website" />
              </div>
              <div className="sm:col-span-2 space-y-1.5">
                <Label>Description</Label>
                <Textarea value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))} rows={3} placeholder="What happened? How was it detected?" />
              </div>
              <div className="sm:col-span-2 flex items-center gap-3">
                <input type="checkbox" id="notifiable" checked={form.notifiable} onChange={e => setForm(f => ({...f, notifiable: e.target.checked}))} className="h-4 w-4" />
                <Label htmlFor="notifiable">Notifiable breach (requires regulator notification)</Label>
              </div>
              {form.notifiable && (
                <div className="sm:col-span-2 space-y-1.5">
                  <Label>Notification Deadline <span className="text-muted-foreground text-xs">(e.g. 72 hours for GDPR)</span></Label>
                  <Input type="datetime-local" value={form.notification_deadline ?? ""} onChange={e => setForm(f => ({...f, notification_deadline: e.target.value}))} />
                </div>
              )}
            </div>
            <div className="flex gap-2 pt-2">
              <Button onClick={handleAdd} disabled={!form.title} className="bg-blue hover:bg-blue/90">Log Incident</Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats */}
      {incidents.length > 0 && (
        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {(["open","investigating","contained","resolved"] as IncidentStatus[]).map(s => (
            <Card key={s}>
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-navy">{incidents.filter(i => i.status === s).length}</p>
                <p className="text-xs text-muted-foreground capitalize">{s}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Active Incidents */}
      {open.length > 0 && (
        <div className="mb-8">
          <h3 className="text-base font-semibold text-navy mb-3">Active Incidents ({open.length})</h3>
          <div className="space-y-3">
            {open.map(inc => (
              <IncidentCard
                key={inc.id}
                incident={inc}
                expanded={expanded === inc.id}
                onToggle={() => setExpanded(expanded === inc.id ? null : inc.id)}
                onStatus={handleStatus}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}

      {/* Resolved */}
      {closed.length > 0 && (
        <div>
          <h3 className="text-base font-semibold text-navy mb-3">Resolved / Closed ({closed.length})</h3>
          <div className="space-y-2">
            {closed.map(inc => (
              <IncidentCard
                key={inc.id}
                incident={inc}
                expanded={expanded === inc.id}
                onToggle={() => setExpanded(expanded === inc.id ? null : inc.id)}
                onStatus={handleStatus}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}

      {incidents.length === 0 && !showForm && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <AlertOctagon className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">No Incidents Logged</h3>
            <p className="text-sm text-muted-foreground mb-4 max-w-sm">
              Log security incidents, near-misses, and breaches to track your response and meet notification obligations.
            </p>
            <Button onClick={() => setShowForm(true)} className="bg-blue hover:bg-blue/90">
              <Plus className="mr-2 h-4 w-4" /> Log First Incident
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function IncidentCard({
  incident: inc, expanded, onToggle, onStatus, onDelete,
}: {
  incident: Incident;
  expanded: boolean;
  onToggle: () => void;
  onStatus: (id: string, s: IncidentStatus) => void;
  onDelete: (id: string) => void;
}) {
  const [rootCause, setRootCause] = useState(inc.root_cause ?? "");
  const [lessons, setLessons] = useState(inc.lessons_learned ?? "");

  const deadlinePassed = inc.notifiable && inc.notification_deadline && new Date(inc.notification_deadline) < new Date();

  return (
    <Card className={cn("transition-shadow", expanded && "shadow-sm")}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className={cn("rounded-full border px-2 py-0.5 text-xs font-medium capitalize", SEV_COLOUR[inc.severity])}>
                {inc.severity}
              </span>
              <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium capitalize", STATUS_COLOUR[inc.status])}>
                {inc.status.replace("_"," ")}
              </span>
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground capitalize">
                {inc.category.replace(/_/g," ")}
              </span>
              {inc.notifiable && (
                <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", deadlinePassed ? "bg-red-100 text-red-700" : "bg-amber-50 text-amber-700")}>
                  {deadlinePassed ? "⚠ Notification Overdue" : "🔔 Notifiable"}
                </span>
              )}
            </div>
            <p className="font-semibold text-navy text-sm">{inc.title}</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              <Clock className="inline h-3 w-3 mr-1" />
              Detected {new Date(inc.detected_at).toLocaleString()}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={onToggle} className="text-muted-foreground hover:text-navy">
              {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            <button onClick={() => onDelete(inc.id)} className="text-muted-foreground hover:text-red-500">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {expanded && (
          <div className="mt-4 space-y-4 border-t pt-4">
            {inc.description && <p className="text-sm text-muted-foreground">{inc.description}</p>}
            {inc.affected_systems.length > 0 && (
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase mb-1">Affected Systems</p>
                <div className="flex flex-wrap gap-1">
                  {inc.affected_systems.map(s => (
                    <span key={s} className="rounded bg-muted px-2 py-0.5 text-xs">{s}</span>
                  ))}
                </div>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-xs">Root Cause</Label>
                <Textarea value={rootCause} onChange={e => setRootCause(e.target.value)} rows={2} placeholder="What caused this incident?" className="text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Lessons Learned</Label>
                <Textarea value={lessons} onChange={e => setLessons(e.target.value)} rows={2} placeholder="What would prevent recurrence?" className="text-sm" />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <p className="text-xs font-medium text-muted-foreground uppercase w-full">Update Status</p>
              {(["open","investigating","contained","resolved","closed"] as IncidentStatus[]).map(s => (
                <button
                  key={s}
                  onClick={() => {
                    updateIncident(inc.id, { status: s, root_cause: rootCause || null, lessons_learned: lessons || null });
                    onStatus(inc.id, s);
                  }}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition-colors capitalize",
                    inc.status === s ? "bg-navy text-white border-navy" : "border-border text-muted-foreground hover:border-blue/40"
                  )}
                >
                  {s.replace("_"," ")}
                </button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

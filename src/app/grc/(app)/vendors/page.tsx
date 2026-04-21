"use client";

import { useState, useEffect } from "react";
import { Building2, Plus, X, ExternalLink, ChevronDown, ChevronUp, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { getVendors, addVendor, updateVendor, deleteVendor } from "@/lib/grc/demo-store";
import { cn } from "@/lib/utils";
import type { Vendor, VendorRiskLevel, VendorStatus } from "@/lib/grc/types";

const RISK_COLOUR: Record<VendorRiskLevel, string> = {
  low:      "bg-green/10 text-green-700 border-green/20",
  medium:   "bg-amber-50 text-amber-700 border-amber-200",
  high:     "bg-orange-50 text-orange-700 border-orange-200",
  critical: "bg-red-50 text-red-700 border-red-200",
};

const STATUS_COLOUR: Record<VendorStatus, string> = {
  active:       "bg-green/10 text-green-700",
  under_review: "bg-amber-50 text-amber-700",
  offboarded:   "bg-muted text-muted-foreground",
};

const CATEGORIES = ["cloud", "software", "services", "infrastructure", "hardware", "consulting", "other"];
const DATA_ACCESS_OPTIONS = ["personal_data", "financial_data", "health_data", "intellectual_property", "credentials", "none"];

const EMPTY: Omit<Vendor, "id" | "created_at" | "updated_at"> = {
  org_id: "",
  name: "",
  website: null,
  contact_email: null,
  category: "software",
  data_access: [],
  criticality: "medium",
  inherent_risk: "medium",
  residual_risk: null,
  status: "active",
  review_date: null,
  questionnaire_sent_at: null,
  questionnaire_responded_at: null,
  notes: null,
};

function getRiskScore(level: VendorRiskLevel): number {
  return { low: 1, medium: 2, high: 3, critical: 4 }[level];
}

export default function VendorsPage() {
  const { isLoading, isDemo, org } = useGrcAuth();
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [filter, setFilter] = useState<"all" | VendorRiskLevel>("all");

  useEffect(() => {
    if (!isLoading) setVendors(getVendors());
  }, [isLoading]);

  function handleAdd() {
    if (!form.name || !org) return;
    addVendor({ ...form, org_id: org.id });
    setVendors(getVendors());
    setShowForm(false);
    setForm(EMPTY);
  }

  function handleDelete(id: string) {
    deleteVendor(id);
    setVendors(getVendors());
  }

  function toggleDataAccess(val: string) {
    setForm(f => ({
      ...f,
      data_access: f.data_access.includes(val)
        ? f.data_access.filter(d => d !== val)
        : [...f.data_access, val],
    }));
  }

  const sorted = [...vendors].sort((a, b) => getRiskScore(b.inherent_risk) - getRiskScore(a.inherent_risk));
  const filtered = filter === "all" ? sorted : sorted.filter(v => v.inherent_risk === filter);

  const highRisk = vendors.filter(v => v.inherent_risk === "high" || v.inherent_risk === "critical").length;
  const reviewDue = vendors.filter(v => v.review_date && new Date(v.review_date) <= new Date()).length;

  if (isLoading) return null;

  return (
    <div>
      {isDemo && <DemoBanner />}
      <GrcPageHeader
        title="Vendor Risk"
        description="Track third-party suppliers and assess their security risk to your organisation."
        action={
          <Button onClick={() => setShowForm(!showForm)} className="bg-blue hover:bg-blue/90" size="sm">
            <Plus className="mr-2 h-4 w-4" /> Add Vendor
          </Button>
        }
      />

      {/* Alerts */}
      {(highRisk > 0 || reviewDue > 0) && (
        <div className="mb-4 space-y-2">
          {highRisk > 0 && (
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm">
              <AlertTriangle className="h-4 w-4 text-red-500 shrink-0" />
              <span className="text-red-700">{highRisk} vendor{highRisk > 1 ? "s" : ""} rated High or Critical risk — review controls in place</span>
            </div>
          )}
          {reviewDue > 0 && (
            <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm">
              <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />
              <span className="text-amber-700">{reviewDue} vendor review{reviewDue > 1 ? "s" : ""} overdue</span>
            </div>
          )}
        </div>
      )}

      {/* Add Form */}
      {showForm && (
        <Card className="mb-6">
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-navy">Add Vendor</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Vendor Name *</Label>
                <Input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="AWS, Salesforce, etc." />
              </div>
              <div className="space-y-1.5">
                <Label>Category</Label>
                <select value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  {CATEGORIES.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>Website</Label>
                <Input value={form.website ?? ""} onChange={e => setForm(f => ({...f, website: e.target.value || null}))} placeholder="https://vendor.com" />
              </div>
              <div className="space-y-1.5">
                <Label>Contact Email</Label>
                <Input type="email" value={form.contact_email ?? ""} onChange={e => setForm(f => ({...f, contact_email: e.target.value || null}))} placeholder="security@vendor.com" />
              </div>
              <div className="space-y-1.5">
                <Label>Inherent Risk</Label>
                <select value={form.inherent_risk} onChange={e => setForm(f => ({...f, inherent_risk: e.target.value as VendorRiskLevel}))} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  {(["low","medium","high","critical"] as VendorRiskLevel[]).map(r => <option key={r} value={r}>{r.charAt(0).toUpperCase()+r.slice(1)}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>Criticality to Business</Label>
                <select value={form.criticality} onChange={e => setForm(f => ({...f, criticality: e.target.value as VendorRiskLevel}))} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  {(["low","medium","high","critical"] as VendorRiskLevel[]).map(r => <option key={r} value={r}>{r.charAt(0).toUpperCase()+r.slice(1)}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2 space-y-1.5">
                <Label>Data Access</Label>
                <div className="flex flex-wrap gap-2">
                  {DATA_ACCESS_OPTIONS.map(opt => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleDataAccess(opt)}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                        form.data_access.includes(opt) ? "bg-navy text-white border-navy" : "border-border text-muted-foreground"
                      )}
                    >
                      {opt.replace(/_/g," ")}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Next Review Date</Label>
                <Input type="date" value={form.review_date ?? ""} onChange={e => setForm(f => ({...f, review_date: e.target.value || null}))} />
              </div>
              <div className="space-y-1.5">
                <Label>Notes</Label>
                <Textarea value={form.notes ?? ""} onChange={e => setForm(f => ({...f, notes: e.target.value || null}))} rows={2} />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button onClick={handleAdd} disabled={!form.name} className="bg-blue hover:bg-blue/90">Add Vendor</Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats */}
      {vendors.length > 0 && (
        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-navy">{vendors.length}</p><p className="text-xs text-muted-foreground">Total Vendors</p></CardContent></Card>
          <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-red-600">{highRisk}</p><p className="text-xs text-muted-foreground">High / Critical</p></CardContent></Card>
          <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-amber-600">{reviewDue}</p><p className="text-xs text-muted-foreground">Reviews Due</p></CardContent></Card>
          <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-navy">{vendors.filter(v => v.data_access.includes("personal_data")).length}</p><p className="text-xs text-muted-foreground">Access Personal Data</p></CardContent></Card>
        </div>
      )}

      {/* Filter */}
      {vendors.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {(["all","low","medium","high","critical"] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors capitalize",
                filter === f ? "bg-navy text-white border-navy" : "border-border text-muted-foreground"
              )}
            >
              {f} {f !== "all" && `(${vendors.filter(v => v.inherent_risk === f).length})`}
            </button>
          ))}
        </div>
      )}

      {/* Vendor List */}
      <div className="space-y-3">
        {filtered.map(v => (
          <Card key={v.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className={cn("rounded-full border px-2 py-0.5 text-xs font-medium", RISK_COLOUR[v.inherent_risk])}>
                      {v.inherent_risk} risk
                    </span>
                    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium capitalize", STATUS_COLOUR[v.status])}>
                      {v.status.replace("_"," ")}
                    </span>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground capitalize">{v.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-navy">{v.name}</p>
                    {v.website && (
                      <a href={v.website} target="_blank" rel="noopener noreferrer" className="text-blue hover:underline">
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  {v.data_access.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {v.data_access.map(d => <span key={d} className="text-xs text-muted-foreground">{d.replace(/_/g," ")}</span>).reduce((acc, el, i) => i === 0 ? [el] : [...acc, <span key={`sep-${i}`} className="text-muted-foreground text-xs">·</span>, el], [] as React.ReactNode[])}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => setExpanded(expanded === v.id ? null : v.id)} className="text-muted-foreground hover:text-navy">
                    {expanded === v.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  <button onClick={() => handleDelete(v.id)} className="text-muted-foreground hover:text-red-500">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {expanded === v.id && (
                <div className="mt-4 border-t pt-4 space-y-3 text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div><p className="text-xs text-muted-foreground uppercase">Criticality</p><p className="font-medium capitalize">{v.criticality}</p></div>
                    <div><p className="text-xs text-muted-foreground uppercase">Review Date</p><p className="font-medium">{v.review_date ? new Date(v.review_date).toLocaleDateString() : "Not set"}</p></div>
                    {v.contact_email && <div><p className="text-xs text-muted-foreground uppercase">Contact</p><p className="font-medium">{v.contact_email}</p></div>}
                  </div>
                  {v.notes && <p className="text-muted-foreground">{v.notes}</p>}
                  <div className="flex flex-wrap gap-2">
                    <select
                      value={v.status}
                      onChange={e => { updateVendor(v.id, { status: e.target.value as VendorStatus }); setVendors(getVendors()); }}
                      className="h-8 rounded border border-input bg-background px-2 text-xs"
                    >
                      {(["active","under_review","offboarded"] as VendorStatus[]).map(s => <option key={s} value={s}>{s.replace("_"," ")}</option>)}
                    </select>
                    <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => { updateVendor(v.id, { questionnaire_sent_at: new Date().toISOString() }); setVendors(getVendors()); }}>
                      Mark Questionnaire Sent
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {vendors.length === 0 && !showForm && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Building2 className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">No Vendors Tracked</h3>
            <p className="text-sm text-muted-foreground mb-4 max-w-sm">
              Add your suppliers, cloud providers, and software vendors to assess and track their security risk.
            </p>
            <Button onClick={() => setShowForm(true)} className="bg-blue hover:bg-blue/90">
              <Plus className="mr-2 h-4 w-4" /> Add First Vendor
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

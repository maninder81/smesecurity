"use client";

import type {
  Organisation,
  TeamMember,
  FrameworkInstance,
  ControlInstance,
  Evidence,
  Risk,
  Task,
  ControlStatus,
  GrcUser,
  ComplianceSnapshot,
  Policy,
  Incident,
  Vendor,
  DomainCheckResult,
  AuditEntry,
  AuditAction,
  AuditEntity,
} from "./types";
import { getControlsForFramework } from "./frameworks";

// ── Helpers ────────────────────────────────────────────────────────

function uuid(): string {
  return crypto.randomUUID();
}

function now(): string {
  return new Date().toISOString();
}

function getStore<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(`grc_${key}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setStore<T>(key: string, data: T[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(`grc_${key}`, JSON.stringify(data));
}

function getSingle<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(`grc_${key}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setSingle<T>(key: string, data: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(`grc_${key}`, JSON.stringify(data));
}

// ── Demo User ──────────────────────────────────────────────────────

const DEMO_USER: GrcUser = {
  id: "demo-user-001",
  email: "demo@smesecurity.com",
  name: "Demo User",
};

export function getDemoUser(): GrcUser {
  return DEMO_USER;
}

// ── Organisation ───────────────────────────────────────────────────

export function getOrg(): Organisation | null {
  return getSingle<Organisation>("org");
}

export function setOrg(org: Organisation): void {
  setSingle("org", org);
}

export function hasCompletedOnboarding(): boolean {
  return getOrg() !== null;
}

// ── Team Members ───────────────────────────────────────────────────

export function getTeamMembers(): TeamMember[] {
  return getStore<TeamMember>("team_members");
}

export function addTeamMember(member: Omit<TeamMember, "id">): TeamMember {
  const members = getTeamMembers();
  const newMember: TeamMember = { ...member, id: uuid() };
  members.push(newMember);
  setStore("team_members", members);
  return newMember;
}

// ── Framework Instances ────────────────────────────────────────────

export function getFrameworkInstances(): FrameworkInstance[] {
  return getStore<FrameworkInstance>("framework_instances");
}

export function activateFramework(
  orgId: string,
  slug: string,
  name: string,
  targetMaturity?: number
): FrameworkInstance {
  const instances = getFrameworkInstances();

  // Don't duplicate
  const existing = instances.find(
    (f) => f.org_id === orgId && f.definition_slug === slug
  );
  if (existing) return existing;

  const instance: FrameworkInstance = {
    id: uuid(),
    org_id: orgId,
    definition_slug: slug,
    name,
    target_maturity: targetMaturity,
    is_active: true,
    created_at: now(),
    updated_at: now(),
  };

  instances.push(instance);
  setStore("framework_instances", instances);

  // Materialise control instances
  const controlDefs = getControlsForFramework(slug);
  const controlInstances = getControlInstances();

  for (const def of controlDefs) {
    controlInstances.push({
      id: uuid(),
      org_id: orgId,
      framework_instance_id: instance.id,
      definition_id: def.id,
      code: def.code,
      title: def.title,
      status: "not_started",
      implementation_notes: "",
      review_date: null,
      owner_id: null,
      created_at: now(),
      updated_at: now(),
    });
  }

  setStore("control_instances", controlInstances);
  return instance;
}

// ── Control Instances ──────────────────────────────────────────────

export function getControlInstances(): ControlInstance[] {
  return getStore<ControlInstance>("control_instances");
}

export function getControlsByFramework(
  frameworkInstanceId: string
): ControlInstance[] {
  return getControlInstances().filter(
    (c) => c.framework_instance_id === frameworkInstanceId
  );
}

export function getControlById(controlId: string): ControlInstance | null {
  return getControlInstances().find((c) => c.id === controlId) ?? null;
}

export function updateControl(
  controlId: string,
  updates: Partial<Pick<ControlInstance, "status" | "implementation_notes" | "review_date" | "owner_id">>
): ControlInstance | null {
  const controls = getControlInstances();
  const idx = controls.findIndex((c) => c.id === controlId);
  if (idx === -1) return null;

  controls[idx] = {
    ...controls[idx],
    ...updates,
    updated_at: now(),
  };

  setStore("control_instances", controls);
  const detail = updates.status ? `Status → ${updates.status.replace(/_/g, " ")}` : null;
  addAuditEntry("update", "control", controlId, controls[idx].title, detail);
  return controls[idx];
}

// ── Evidence ───────────────────────────────────────────────────────

export function getEvidence(): Evidence[] {
  return getStore<Evidence>("evidence");
}

export function getEvidenceForControl(controlInstanceId: string): Evidence[] {
  return getEvidence().filter(
    (e) => e.control_instance_id === controlInstanceId
  );
}

export function addEvidence(
  evidence: Omit<Evidence, "id" | "created_at">
): Evidence {
  const items = getEvidence();
  const newEvidence: Evidence = {
    ...evidence,
    id: uuid(),
    created_at: now(),
  };
  items.push(newEvidence);
  setStore("evidence", items);
  return newEvidence;
}

export function deleteEvidence(evidenceId: string): boolean {
  const items = getEvidence();
  const filtered = items.filter((e) => e.id !== evidenceId);
  if (filtered.length === items.length) return false;
  setStore("evidence", filtered);
  return true;
}

// ── Risks ──────────────────────────────────────────────────────────

export function getRisks(): Risk[] {
  return getStore<Risk>("risks");
}

export function getRiskById(riskId: string): Risk | null {
  return getRisks().find((r) => r.id === riskId) ?? null;
}

export function addRisk(risk: Omit<Risk, "id" | "created_at" | "updated_at">): Risk {
  const risks = getRisks();
  const newRisk: Risk = {
    ...risk,
    id: uuid(),
    created_at: now(),
    updated_at: now(),
  };
  risks.push(newRisk);
  setStore("risks", risks);
  addAuditEntry("create", "risk", newRisk.id, newRisk.title, null);
  return newRisk;
}

export function updateRisk(
  riskId: string,
  updates: Partial<Risk>
): Risk | null {
  const risks = getRisks();
  const idx = risks.findIndex((r) => r.id === riskId);
  if (idx === -1) return null;

  risks[idx] = { ...risks[idx], ...updates, updated_at: now() };
  setStore("risks", risks);
  addAuditEntry("update", "risk", riskId, risks[idx].title, null);
  return risks[idx];
}

export function deleteRisk(riskId: string): boolean {
  const risks = getRisks();
  const item = risks.find((r) => r.id === riskId);
  const filtered = risks.filter((r) => r.id !== riskId);
  if (filtered.length === risks.length) return false;
  setStore("risks", filtered);
  if (item) addAuditEntry("delete", "risk", riskId, item.title, null);
  return true;
}

// ── Tasks ──────────────────────────────────────────────────────────

export function getTasks(): Task[] {
  return getStore<Task>("tasks");
}

export function getTaskById(taskId: string): Task | null {
  return getTasks().find((t) => t.id === taskId) ?? null;
}

export function addTask(
  task: Omit<Task, "id" | "created_at" | "updated_at" | "completed_at">
): Task {
  const tasks = getTasks();
  const newTask: Task = {
    ...task,
    id: uuid(),
    completed_at: null,
    created_at: now(),
    updated_at: now(),
  };
  tasks.push(newTask);
  setStore("tasks", tasks);
  addAuditEntry("create", "task", newTask.id, newTask.title, null);
  return newTask;
}

export function updateTask(
  taskId: string,
  updates: Partial<Task>
): Task | null {
  const tasks = getTasks();
  const idx = tasks.findIndex((t) => t.id === taskId);
  if (idx === -1) return null;

  tasks[idx] = {
    ...tasks[idx],
    ...updates,
    completed_at:
      updates.status === "done" ? now() : tasks[idx].completed_at,
    updated_at: now(),
  };
  setStore("tasks", tasks);
  return tasks[idx];
}

export function deleteTask(taskId: string): boolean {
  const tasks = getTasks();
  const filtered = tasks.filter((t) => t.id !== taskId);
  if (filtered.length === tasks.length) return false;
  setStore("tasks", filtered);
  return true;
}

// ── Compliance Snapshots ──────────────────────────────────────────

export function getSnapshots(): ComplianceSnapshot[] {
  return getStore<ComplianceSnapshot>("snapshots");
}

export function addSnapshot(
  snapshot: Omit<ComplianceSnapshot, "id" | "created_at">
): ComplianceSnapshot {
  const snapshots = getSnapshots();
  const newSnapshot: ComplianceSnapshot = {
    ...snapshot,
    id: uuid(),
    created_at: now(),
  };
  snapshots.push(newSnapshot);
  setStore("snapshots", snapshots);
  return newSnapshot;
}

export function deleteSnapshot(snapshotId: string): boolean {
  const snapshots = getSnapshots();
  const filtered = snapshots.filter((s) => s.id !== snapshotId);
  if (filtered.length === snapshots.length) return false;
  setStore("snapshots", filtered);
  return true;
}

// ── Policies ──────────────────────────────────────────────────────

export function getPolicies(): Policy[] {
  return getStore<Policy>("policies");
}

export function getPolicyById(policyId: string): Policy | null {
  return getPolicies().find((p) => p.id === policyId) ?? null;
}

export function addPolicy(
  policy: Omit<Policy, "id" | "created_at" | "updated_at">
): Policy {
  const policies = getPolicies();
  const newPolicy: Policy = {
    ...policy,
    id: uuid(),
    created_at: now(),
    updated_at: now(),
  };
  policies.push(newPolicy);
  setStore("policies", policies);
  return newPolicy;
}

export function updatePolicy(
  policyId: string,
  updates: Partial<Policy>
): Policy | null {
  const policies = getPolicies();
  const idx = policies.findIndex((p) => p.id === policyId);
  if (idx === -1) return null;

  policies[idx] = {
    ...policies[idx],
    ...updates,
    updated_at: now(),
  };
  setStore("policies", policies);
  return policies[idx];
}

export function deletePolicy(policyId: string): boolean {
  const policies = getPolicies();
  const filtered = policies.filter((p) => p.id !== policyId);
  if (filtered.length === policies.length) return false;
  setStore("policies", filtered);
  return true;
}


// ── Incidents ─────────────────────────────────────────────────────

export function getIncidents(): Incident[] {
  return getStore<Incident>("incidents");
}

export function addIncident(incident: Omit<Incident, "id" | "created_at" | "updated_at">): Incident {
  const items = getIncidents();
  const newItem: Incident = { ...incident, id: uuid(), created_at: now(), updated_at: now() };
  items.push(newItem);
  setStore("incidents", items);
  addAuditEntry("create", "incident", newItem.id, newItem.title, `Severity: ${newItem.severity}`);
  return newItem;
}

export function updateIncident(id: string, updates: Partial<Incident>): Incident | null {
  const items = getIncidents();
  const idx = items.findIndex((i) => i.id === id);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...updates, updated_at: now() };
  setStore("incidents", items);
  const detail = updates.status ? `Status → ${updates.status}` : null;
  addAuditEntry("update", "incident", id, items[idx].title, detail);
  return items[idx];
}

export function deleteIncident(id: string): boolean {
  const items = getIncidents();
  const item = items.find((i) => i.id === id);
  const filtered = items.filter((i) => i.id !== id);
  if (filtered.length === items.length) return false;
  setStore("incidents", filtered);
  if (item) addAuditEntry("delete", "incident", id, item.title, null);
  return true;
}

// ── Vendors ───────────────────────────────────────────────────────

export function getVendors(): Vendor[] {
  return getStore<Vendor>("vendors");
}

export function addVendor(vendor: Omit<Vendor, "id" | "created_at" | "updated_at">): Vendor {
  const items = getVendors();
  const newItem: Vendor = { ...vendor, id: uuid(), created_at: now(), updated_at: now() };
  items.push(newItem);
  setStore("vendors", items);
  addAuditEntry("create", "vendor", newItem.id, newItem.name, `Risk: ${newItem.inherent_risk}`);
  return newItem;
}

export function updateVendor(id: string, updates: Partial<Vendor>): Vendor | null {
  const items = getVendors();
  const idx = items.findIndex((v) => v.id === id);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...updates, updated_at: now() };
  setStore("vendors", items);
  return items[idx];
}

export function deleteVendor(id: string): boolean {
  const items = getVendors();
  const filtered = items.filter((v) => v.id !== id);
  if (filtered.length === items.length) return false;
  setStore("vendors", filtered);
  return true;
}

// ── Domain Check Results ─────────────────────────────────────────

export function getDomainCheckResult(): DomainCheckResult | null {
  return getSingle<DomainCheckResult>("domain_check");
}

export function setDomainCheckResult(result: DomainCheckResult): void {
  setSingle("domain_check", result);
}

// ── Audit Trail ───────────────────────────────────────────────────

export function getAuditLog(): AuditEntry[] {
  return getStore<AuditEntry>("audit_log");
}

export function addAuditEntry(
  action: AuditAction,
  entity: AuditEntity,
  entity_id: string,
  entity_label: string,
  detail: string | null = null
): void {
  const org = getOrg();
  const entry: AuditEntry = {
    id: uuid(),
    org_id: org?.id ?? "demo",
    action,
    entity,
    entity_id,
    entity_label,
    detail,
    performed_by: DEMO_USER.name,
    created_at: now(),
  };
  const log = getAuditLog();
  // Keep last 500 entries
  const trimmed = [entry, ...log].slice(0, 500);
  setStore("audit_log", trimmed);
}

// ── SCF Framework Interests (selected during onboarding) ──────────

export function getScfInterests(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem("grc_scf_interests");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function setScfInterests(indices: number[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("grc_scf_interests", JSON.stringify(indices));
}

// ── Clear All Demo Data ────────────────────────────────────────────

export function clearAllDemoData(): void {
  if (typeof window === "undefined") return;
  const keys = [
    "grc_org",
    "grc_team_members",
    "grc_framework_instances",
    "grc_control_instances",
    "grc_evidence",
    "grc_risks",
    "grc_tasks",
    "grc_snapshots",
    "grc_policies",
    "grc_scf_interests",
    "grc_incidents",
    "grc_vendors",
    "grc_domain_check",
    "grc_audit_log",
  ];
  keys.forEach((k) => localStorage.removeItem(k));
}

// ── Enums & Literals ──────────────────────────────────────────────

export type Region =
  | "au" | "nz" | "us" | "ca" | "gb" | "eu"
  | "in" | "sg" | "my" | "ae" | "za" | "global";

export type PlanTier = "free" | "starter" | "professional";
export type OrgRole = "owner" | "admin" | "contributor" | "viewer";

export type ControlStatus = "not_started" | "in_progress" | "implemented" | "not_applicable";
export type RiskTreatment = "accept" | "mitigate" | "transfer" | "avoid";
export type TaskStatus = "todo" | "in_progress" | "done";
export type TaskPriority = "low" | "medium" | "high" | "critical";
export type EvidenceSourceType = "upload" | "auto_scan" | "policy" | "template";

export type IndustryType =
  | "healthcare" | "finance" | "retail" | "professional_services"
  | "manufacturing" | "technology" | "education" | "government"
  | "legal" | "hospitality" | "construction" | "other";

export type EmployeeRange = "1-5" | "6-20" | "21-50" | "51-200" | "200+";

export type FrameworkPriority = "essential" | "recommended" | "optional";

// ── Organisation ───────────────────────────────────────────────────

export interface Organisation {
  id: string;
  name: string;
  country: string;            // ISO 3166-1 alpha-2
  region: Region;
  timezone: string;           // IANA
  currency: string;           // ISO 4217
  registration_number: string | null;
  registration_label: string | null;
  industry: IndustryType;
  employee_count: EmployeeRange;
  primary_domain: string | null;
  locale: string;             // BCP 47
  plan: PlanTier;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  org_id: string;
  user_id: string;
  role: OrgRole;
  name: string;
  email: string;
  invited_at: string;
  accepted_at: string | null;
}

// ── Framework Definitions (static seed data — read-only) ──────────

export interface FrameworkDefinition {
  slug: string;
  name: string;
  description: string;
  version: string;
  region: Region;
  regions_applicable: Region[];
  category: "regulatory" | "best_practice" | "insurance" | "certification";
  tier_required: PlanTier;
  sort_order: number;
  metadata: Record<string, unknown>;
}

export interface ControlDefinition {
  id: string;                   // unique: `{framework_slug}-{code}`
  framework_slug: string;
  code: string;                 // e.g. "CIS-01", "E8-MFA-01"
  title: string;
  description: string;
  plain_english: string;
  guidance: string;
  category: string;
  maturity_level?: number;
  automated_check_type?: string | null;
  effort_estimate: "quick_win" | "half_day" | "few_days" | "major_project";
  sort_order: number;
}

// ── Framework Instances (per-org, persisted) ──────────────────────

export interface FrameworkInstance {
  id: string;
  org_id: string;
  definition_slug: string;
  name: string;
  target_maturity?: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ControlInstance {
  id: string;
  org_id: string;
  framework_instance_id: string;
  definition_id: string;        // references ControlDefinition.id
  code: string;
  title: string;
  status: ControlStatus;
  implementation_notes: string;
  review_date: string | null;
  owner_id: string | null;
  created_at: string;
  updated_at: string;
}

// ── Evidence ───────────────────────────────────────────────────────

export interface Evidence {
  id: string;
  org_id: string;
  control_instance_id: string | null;
  title: string;
  description: string;
  file_path: string | null;
  file_type: string | null;
  file_size: number | null;
  source_type: EvidenceSourceType;
  uploaded_by: string;
  tags: string[];
  created_at: string;
}

// ── Risk Register ──────────────────────────────────────────────────

export interface Risk {
  id: string;
  org_id: string;
  title: string;
  description: string;
  category: string;
  likelihood: number;           // 1-5
  impact: number;               // 1-5
  inherent_score: number;       // likelihood * impact
  treatment: RiskTreatment;
  treatment_plan: string;
  residual_likelihood: number | null;
  residual_impact: number | null;
  residual_score: number | null;
  owner_id: string | null;
  status: "open" | "closed" | "monitoring";
  review_date: string | null;
  linked_control_ids: string[];
  created_at: string;
  updated_at: string;
}

// ── Tasks ──────────────────────────────────────────────────────────

export interface Task {
  id: string;
  org_id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  assignee_id: string | null;
  due_date: string | null;
  linked_control_id: string | null;
  linked_risk_id: string | null;
  effort_estimate: string | null;
  created_by: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

// ── Onboarding ─────────────────────────────────────────────────────

export interface OnboardingState {
  step: number;
  org_name: string;
  industry: IndustryType;
  country: string;
  employee_count: EmployeeRange;
  role: string;
  primary_domain: string;
  selected_frameworks: string[];
  selected_scf_sources: number[];   // SCF source indices selected during onboarding
  target_maturity?: number;
  invited_emails: string[];
}

// ── Framework Recommendation ───────────────────────────────────────

export interface FrameworkRecommendation {
  slug: string;
  reason: string;
  priority: FrameworkPriority;
}

// ── Dashboard ──────────────────────────────────────────────────────

export interface FrameworkProgress {
  framework_instance_id: string;
  framework_slug: string;
  framework_name: string;
  total_controls: number;
  implemented: number;
  in_progress: number;
  not_started: number;
  not_applicable: number;
  score: number;
}

// ── Auth Context ───────────────────────────────────────────────────

export interface GrcUser {
  id: string;
  email: string;
  name: string;
}

export interface GrcAuthState {
  user: GrcUser | null;
  org: Organisation | null;
  membership: TeamMember | null;
  isDemo: boolean;
  isLoading: boolean;
  hasCompletedOnboarding: boolean;
}

// ── Compliance Snapshots ──────────────────────────────────────────

export interface ComplianceSnapshot {
  id: string;
  org_id: string;
  overall_score: number;
  framework_scores: { slug: string; name: string; score: number }[];
  total_controls: number;
  implemented: number;
  in_progress: number;
  not_started: number;
  created_at: string;
}

// ── Incident Log ──────────────────────────────────────────────────

export type IncidentSeverity = "low" | "medium" | "high" | "critical";
export type IncidentStatus = "open" | "investigating" | "contained" | "resolved" | "closed";

export interface Incident {
  id: string;
  org_id: string;
  title: string;
  description: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  category: string;
  affected_systems: string[];
  linked_control_ids: string[];
  linked_risk_ids: string[];
  detected_at: string;
  contained_at: string | null;
  resolved_at: string | null;
  root_cause: string | null;
  lessons_learned: string | null;
  notifiable: boolean;
  notification_deadline: string | null;
  created_at: string;
  updated_at: string;
}

// ── Vendor / Third-Party Risk ─────────────────────────────────────

export type VendorRiskLevel = "low" | "medium" | "high" | "critical";
export type VendorStatus = "active" | "under_review" | "offboarded";

export interface Vendor {
  id: string;
  org_id: string;
  name: string;
  website: string | null;
  contact_email: string | null;
  category: string;
  data_access: string[];
  criticality: VendorRiskLevel;
  inherent_risk: VendorRiskLevel;
  residual_risk: VendorRiskLevel | null;
  status: VendorStatus;
  review_date: string | null;
  questionnaire_sent_at: string | null;
  questionnaire_responded_at: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

// ── Domain Security Checks ────────────────────────────────────────

export type CheckItemStatus = "pass" | "fail" | "warn" | "unknown";

export interface CheckItem {
  status: CheckItemStatus;
  message: string;
  detail?: string;
}

export interface DomainCheckResult {
  domain: string;
  checked_at: string;
  spf: CheckItem;
  dmarc: CheckItem;
  mx: CheckItem;
  https: CheckItem;
  ssl_valid: CheckItem;
  ssl_expiry_days: number | null;
  dnssec: CheckItem;
  overall_grade: "A" | "B" | "C" | "D" | "F";
  pass_count: number;
  total_checks: number;
}

// ── Audit Trail ───────────────────────────────────────────────────

export type AuditAction = "create" | "update" | "delete";
export type AuditEntity =
  | "control" | "risk" | "task" | "incident" | "vendor"
  | "policy" | "evidence" | "framework";

export interface AuditEntry {
  id: string;
  org_id: string;
  action: AuditAction;
  entity: AuditEntity;
  entity_id: string;
  entity_label: string;
  detail: string | null;
  performed_by: string;
  created_at: string;
}

// ── Policies ──────────────────────────────────────────────────────

export type PolicyStatus = "draft" | "active" | "archived";

export interface PolicyTemplate {
  id: string;
  title: string;
  description: string;
  category: string;
  content: string; // Markdown with merge fields
  linked_control_codes: string[];
}

export interface Policy {
  id: string;
  org_id: string;
  template_id: string | null;
  title: string;
  content: string; // Rendered markdown
  status: PolicyStatus;
  version: number;
  approved_by: string | null;
  approved_at: string | null;
  linked_control_ids: string[];
  created_at: string;
  updated_at: string;
}

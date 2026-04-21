// ── SCF 2025.4 TypeScript Types ────────────────────────────────────────────

export interface ScfSource {
  /** 0-based index in the sources array (stable reference within a version) */
  idx: number;
  /** Geographic grouping: General | US | EMEA | APAC | Americas */
  geo: string;
  /** Column header exactly as it appears in the SCF Excel sheet */
  col_header: string;
  /** Short source name (e.g. "CIS", "ISO", "AICPA") */
  source: string;
  /** Full authoritative source name */
  full_name: string;
  /** Official URL for the source document */
  url: string | null;
  /** Whether a STRM (Set Theory Relationship Mapping) file exists */
  has_strm: boolean;

  // ── Derived / enriched fields (not from Excel) ──────────────────────
  /** URL-safe slug for routing: `scf-{idx}` */
  slug: string;
  /** Derived region tag for recommendation engine */
  region: string;
  /** Derived category for UI display */
  category: "regulatory" | "best_practice" | "certification" | "insurance" | "other";
  /** Number of parent (non-sub) SCF controls mapped to this source */
  control_count: number;
  /** Display flag emoji for this region */
  flag: string;
}

export interface ScfControl {
  /** SCF control number, e.g. "GOV-01" or "NET-04.2" */
  id: string;
  /** 3-letter domain abbreviation, e.g. "GOV", "NET" */
  domain: string;
  /** Control name */
  name: string;
  /** Full control description */
  desc: string | null;
  /** Review cadence: Annual, Semi-Annual, Quarterly, etc. */
  cadence: string | null;
  /** Implementation guidance for micro/small businesses (<10 staff) */
  guidance_xs: string | null;
  /** Implementation guidance for small businesses (10-49 staff) */
  guidance_s: string | null;
  /** Implementation guidance for medium businesses (50-249 staff) */
  guidance_m: string | null;
  /** Assessment question */
  question: string | null;
  /** Relative control weighting 1-10 */
  weight: number | null;
  /** True if this is a sub-control (id contains a dot) */
  is_sub: boolean;
  /** Indices into the sources array for frameworks that reference this control */
  fw: number[];
}

export interface ScfEvidenceRequest {
  id: string;
  title: string;
  desc: string | null;
}

export interface ScfRisk {
  id: string;
  name: string;
  desc: string | null;
}

export interface ScfThreat {
  id: string;
  name: string;
  desc: string | null;
}

export interface ScfDataFile {
  version: string;
  generated: string;
  sources: Omit<ScfSource, "idx" | "slug" | "region" | "category" | "control_count" | "flag">[];
  source_col_map: Record<string, number>;
  controls: ScfControl[];
  erl: ScfEvidenceRequest[];
  risks: ScfRisk[];
  threats: ScfThreat[];
}

// ── SCF Domain Definition ──────────────────────────────────────────────────

export interface ScfDomain {
  abbrev: string;
  name: string;
}

export const SCF_DOMAINS: ScfDomain[] = [
  { abbrev: "GOV", name: "Cybersecurity & Data Protection Governance" },
  { abbrev: "AAT", name: "Artificial Intelligence & Autonomous Technologies" },
  { abbrev: "AST", name: "Asset Management" },
  { abbrev: "BCD", name: "Business Continuity & Disaster Recovery" },
  { abbrev: "CAP", name: "Capacity & Performance Planning" },
  { abbrev: "CHG", name: "Change Management" },
  { abbrev: "CLD", name: "Cloud Security" },
  { abbrev: "CPL", name: "Compliance" },
  { abbrev: "CFG", name: "Configuration Management" },
  { abbrev: "MON", name: "Continuous Monitoring" },
  { abbrev: "CRY", name: "Cryptographic Protections" },
  { abbrev: "DCH", name: "Data Classification & Handling" },
  { abbrev: "EMB", name: "Embedded Technology" },
  { abbrev: "END", name: "Endpoint Security" },
  { abbrev: "HRS", name: "Human Resources Security" },
  { abbrev: "IAC", name: "Identification & Authentication" },
  { abbrev: "IRO", name: "Incident Response" },
  { abbrev: "IAO", name: "Information Assurance" },
  { abbrev: "MNT", name: "Maintenance" },
  { abbrev: "MDM", name: "Mobile Device Management" },
  { abbrev: "NET", name: "Network Security" },
  { abbrev: "PES", name: "Physical & Environmental Security" },
  { abbrev: "PRI", name: "Data Privacy" },
  { abbrev: "PRM", name: "Project & Resource Management" },
  { abbrev: "RSK", name: "Risk Management" },
  { abbrev: "SEA", name: "Secure Engineering & Architecture" },
  { abbrev: "OPS", name: "Security Operations" },
  { abbrev: "SAT", name: "Security Awareness & Training" },
  { abbrev: "TDA", name: "Technology Development & Acquisition" },
  { abbrev: "TPM", name: "Third-Party Management" },
  { abbrev: "THR", name: "Threat Management" },
  { abbrev: "VPM", name: "Vulnerability & Patch Management" },
  { abbrev: "WEB", name: "Web Security" },
];

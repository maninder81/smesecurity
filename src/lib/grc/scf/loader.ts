/**
 * SCF data loader — server-side only (reads from src/data/scf-2025.4.json).
 * This module MUST only be imported from server components, API routes,
 * and server actions — never from "use client" code.
 */

import fs from "fs";
import path from "path";
import type {
  ScfDataFile,
  ScfSource,
  ScfControl,
  ScfEvidenceRequest,
  ScfRisk,
  ScfThreat,
} from "./types";

// ── Region detection ─────────────────────────────────────────────────────

const GEO_REGION_MAP: Record<string, string> = {
  General: "global",
  US: "us",
  EMEA: "eu", // will be refined below
  APAC: "global", // will be refined below
  Americas: "global", // will be refined below
};

/** Map a (geo, full_name, col_header) → region slug */
function detectRegion(
  geo: string,
  col_header: string,
  full_name: string
): string {
  const text = `${col_header} ${full_name}`.toLowerCase();

  if (geo === "General" || geo === "general") return "global";

  if (geo === "US") {
    // Some US state laws have region implications for non-US companies
    return "us";
  }

  if (geo === "Americas") {
    if (text.includes("canada")) return "ca";
    if (text.includes("brazil") || text.includes("lgpd")) return "global";
    return "global";
  }

  if (geo === "EMEA") {
    if (text.includes("uk") || text.includes("united kingdom") || text.includes("british")) return "gb";
    if (text.includes("gdpr") || text.includes("nis2") || text.includes("dora") || text.includes("ai act") || text.includes("eu ")) return "eu";
    if (text.includes("germany") || text.includes("bsi") || text.includes("bait") || text.includes("deutsch")) return "eu";
    if (text.includes("france")) return "eu";
    if (text.includes("spain") || text.includes("spain")) return "eu";
    if (text.includes("saudi") || text.includes("sama") || text.includes("uae") || text.includes("pdpl") || text.includes("niaf")) return "ae";
    if (text.includes("south africa") || text.includes("popia")) return "za";
    return "eu";
  }

  if (geo === "APAC") {
    if (text.includes("australia") || text.includes("essential 8") || text.includes("essential eight") || text.includes("ism ")) return "au";
    if (text.includes("india") || text.includes("dpdpa") || text.includes("sebi")) return "in";
    if (text.includes("singapore") || text.includes("mas trm")) return "sg";
    if (text.includes("malaysia")) return "my";
    if (text.includes("new zealand") || text.includes("nzism") || text.includes("hisf")) return "nz";
    if (text.includes("china") || text.includes("hong kong") || text.includes("taiwan") || text.includes("japan") || text.includes("south korea") || text.includes("philippines")) return "global";
    return "global";
  }

  return GEO_REGION_MAP[geo] ?? "global";
}

/** Detect framework category from name */
function detectCategory(
  full_name: string,
  col_header: string
): ScfSource["category"] {
  const text = `${full_name} ${col_header}`.toLowerCase();

  // Regulatory / law
  if (
    text.includes("act") ||
    text.includes("law") ||
    text.includes("regulation") ||
    text.includes("cfr") ||
    text.includes("hipaa") ||
    text.includes("gdpr") ||
    text.includes("dpdp") ||
    text.includes("pdpa") ||
    text.includes("ccpa") ||
    text.includes("pipeda") ||
    text.includes("glba") ||
    text.includes("coppa") ||
    text.includes("ferpa") ||
    text.includes("nerc") ||
    text.includes("privacy act") ||
    text.includes("lgpd") ||
    text.includes("directive") ||
    text.includes("dora")
  )
    return "regulatory";

  // Certification
  if (
    text.includes("iso 27001") ||
    text.includes("soc 2") ||
    text.includes("soc2") ||
    text.includes("tisax") ||
    text.includes("fedramp") ||
    text.includes("cmmc") ||
    text.includes("pci dss") ||
    text.includes("cjis") ||
    text.includes("ismap") ||
    text.includes("irap") ||
    text.includes("cyber essentials")
  )
    return "certification";

  // Insurance
  if (
    text.includes("insurance") ||
    text.includes("naic") ||
    text.includes("cyber insurance")
  )
    return "insurance";

  // Default to best practice
  return "best_practice";
}

const FLAG_MAP: Record<string, string> = {
  global: "🌐",
  us: "🇺🇸",
  eu: "🇪🇺",
  gb: "🇬🇧",
  au: "🇦🇺",
  ca: "🇨🇦",
  in: "🇮🇳",
  sg: "🇸🇬",
  my: "🇲🇾",
  nz: "🇳🇿",
  ae: "🇦🇪",
  za: "🇿🇦",
};

// ── Module-level cache ────────────────────────────────────────────────────

let _cachedData: ScfDataFile | null = null;
let _cachedSources: ScfSource[] | null = null;
let _parentControls: ScfControl[] | null = null;

function loadRawData(): ScfDataFile {
  if (_cachedData) return _cachedData;

  const filePath = path.join(process.cwd(), "src", "data", "scf-2025.4.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  _cachedData = JSON.parse(raw) as ScfDataFile;
  return _cachedData;
}

// ── Public API ────────────────────────────────────────────────────────────

/** Load and return all 261 authoritative sources enriched with derived fields */
export function getScfSources(): ScfSource[] {
  if (_cachedSources) return _cachedSources;

  const data = loadRawData();
  const parentCtrls = getScfParentControls();

  const sources: ScfSource[] = data.sources.map((raw, idx) => {
    const region = detectRegion(
      raw.geo ?? "",
      raw.col_header ?? "",
      raw.full_name ?? ""
    );
    const category = detectCategory(raw.full_name ?? "", raw.col_header ?? "");

    // Count parent controls that reference this source
    const control_count = parentCtrls.filter((c) => c.fw.includes(idx)).length;

    return {
      idx,
      geo: raw.geo ?? "General",
      col_header: raw.col_header ?? "",
      source: raw.source ?? "",
      full_name: raw.full_name ?? "",
      url: raw.url ?? null,
      has_strm: raw.has_strm ?? false,
      slug: `scf-${idx}`,
      region,
      category,
      control_count,
      flag: FLAG_MAP[region] ?? "🌐",
    };
  });

  _cachedSources = sources;
  return sources;
}

/** Get a single source by its 0-based index */
export function getScfSource(idx: number): ScfSource | null {
  const sources = getScfSources();
  return sources[idx] ?? null;
}

/** Get all SCF controls (including sub-controls) */
export function getScfAllControls(): ScfControl[] {
  return loadRawData().controls;
}

/** Get only parent SCF controls (no dot in ID) */
export function getScfParentControls(): ScfControl[] {
  if (_parentControls) return _parentControls;
  _parentControls = loadRawData().controls.filter((c) => !c.is_sub);
  return _parentControls;
}

/** Get parent controls mapped to a specific source index */
export function getControlsForSource(sourceIdx: number): ScfControl[] {
  return getScfParentControls().filter((c) => c.fw.includes(sourceIdx));
}

/** Get all controls (parent + sub) for a source */
export function getAllControlsForSource(sourceIdx: number): ScfControl[] {
  return loadRawData().controls.filter((c) => c.fw.includes(sourceIdx));
}

/** Find a single control by its SCF ID */
export function getScfControl(id: string): ScfControl | null {
  return loadRawData().controls.find((c) => c.id === id) ?? null;
}

/** Get the evidence request list */
export function getScfErl(): ScfEvidenceRequest[] {
  return loadRawData().erl;
}

/** Get the risk catalog */
export function getScfRisks(): ScfRisk[] {
  return loadRawData().risks;
}

/** Get the threat catalog */
export function getScfThreats(): ScfThreat[] {
  return loadRawData().threats;
}

/** Group parent controls by domain for a source */
export function getControlsByDomainForSource(
  sourceIdx: number
): Record<string, ScfControl[]> {
  const controls = getControlsForSource(sourceIdx);
  const result: Record<string, ScfControl[]> = {};
  for (const c of controls) {
    if (!result[c.domain]) result[c.domain] = [];
    result[c.domain].push(c);
  }
  return result;
}

/** Get a display name for a source suitable for the marketplace */
export function getSourceDisplayName(source: ScfSource): string {
  // Use full_name if reasonably short, otherwise col_header
  const fn = source.full_name;
  if (fn && fn.length <= 80) return fn;

  // Clean up col_header
  const ch = source.col_header ?? "";
  return ch
    .split("|")
    .map((p) => p.trim())
    .filter(Boolean)
    .join(" — ");
}

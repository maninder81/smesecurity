import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

// ── Types ─────────────────────────────────────────────────────────

interface StrmRow {
  fde_id: string;
  fde_name: string;
  scf_id: string;
  relationship: string;
  strength: number | null;
}

interface StrmFile {
  source_idx: number;
  filename: string;
  focal_name: string;
  rows: StrmRow[];
}

interface StrmJson {
  files: StrmFile[];
}

interface ScfSource {
  geo: string;
  col_header: string;
  source: string;
  full_name: string;
  has_strm: boolean;
}

interface ScfJson {
  sources: ScfSource[];
}

// ── Load data (module-level cache) ────────────────────────────────

let _strmData: StrmJson | null = null;
let _scfSources: ScfSource[] | null = null;

function loadStrmData(): StrmJson | null {
  if (_strmData) return _strmData;
  const p = path.join(process.cwd(), "src", "data", "scf-strm.json");
  if (!fs.existsSync(p)) return null;
  _strmData = JSON.parse(fs.readFileSync(p, "utf-8"));
  return _strmData;
}

function loadScfSources(): ScfSource[] {
  if (_scfSources) return _scfSources;
  const p = path.join(process.cwd(), "src", "data", "scf-2025.4.json");
  if (!fs.existsSync(p)) return [];
  const data: ScfJson = JSON.parse(fs.readFileSync(p, "utf-8"));
  _scfSources = data.sources;
  return _scfSources;
}

// ── Route handler ─────────────────────────────────────────────────
// GET /api/grc/gap-analysis?from=<source_idx>&to=<source_idx>
// Returns STRM mappings showing how framework A's requirements map to framework B

export async function GET(req: NextRequest) {
  const fromIdx = parseInt(req.nextUrl.searchParams.get("from") ?? "", 10);
  const toIdx = parseInt(req.nextUrl.searchParams.get("to") ?? "", 10);

  if (isNaN(fromIdx) || isNaN(toIdx)) {
    return NextResponse.json({ error: "from and to source indices required" }, { status: 400 });
  }

  const strm = loadStrmData();
  const sources = loadScfSources();

  if (!strm) {
    return NextResponse.json({
      error: "STRM data not available",
      hint: "Run: python scripts/extract-strm.py <strm-zip-path>",
    }, { status: 503 });
  }

  const fromSource = sources[fromIdx];
  const toSource = sources[toIdx];

  // Find STRM file for "from" framework
  const strmFile = strm.files.find((f) => f.source_idx === fromIdx);

  if (!strmFile) {
    return NextResponse.json({
      from_idx: fromIdx,
      to_idx: toIdx,
      from_name: fromSource?.full_name ?? `Source ${fromIdx}`,
      to_name: toSource?.full_name ?? `Source ${toIdx}`,
      available: false,
      message: "No STRM mapping available for the selected framework",
      mappings: [],
      summary: { equivalent: 0, subset_of: 0, superset_of: 0, intersects: 0, no_relationship: 0, total: 0 },
    });
  }

  // Get SCF IDs covered by "to" framework
  // We need the scf-2025.4.json controls to know which SCF IDs belong to toIdx
  let toScfIds: Set<string> | null = null;
  try {
    const scfPath = path.join(process.cwd(), "src", "data", "scf-2025.4.json");
    const scfFull = JSON.parse(fs.readFileSync(scfPath, "utf-8"));
    const controls = scfFull.controls as { id: string; fw: number[] }[];
    toScfIds = new Set(controls.filter((c) => c.fw.includes(toIdx)).map((c) => c.id));
  } catch {
    toScfIds = null;
  }

  // Build mappings
  const summary = { equivalent: 0, subset_of: 0, superset_of: 0, intersects: 0, no_relationship: 0, total: 0 };

  const mappings = strmFile.rows.map((row) => {
    const inTarget = toScfIds ? toScfIds.has(row.scf_id) : null;
    const rel = row.relationship;
    if (rel in summary) (summary as Record<string, number>)[rel]++;
    summary.total++;
    return {
      fde_id: row.fde_id,
      fde_name: row.fde_name,
      scf_id: row.scf_id,
      relationship: rel,
      strength: row.strength,
      covered_by_target: inTarget,
    };
  });

  // Coverage calculation
  const covered = mappings.filter((m) =>
    m.covered_by_target &&
    (m.relationship === "equivalent" || m.relationship === "subset_of" || m.relationship === "superset_of" || m.relationship === "intersects")
  ).length;
  const applicable = mappings.filter((m) => m.relationship !== "no_relationship").length;
  const coverage_pct = applicable > 0 ? Math.round((covered / applicable) * 100) : null;

  return NextResponse.json({
    from_idx: fromIdx,
    to_idx: toIdx,
    from_name: fromSource?.full_name ?? `Source ${fromIdx}`,
    to_name: toSource?.full_name ?? `Source ${toIdx}`,
    available: true,
    mappings,
    summary,
    coverage_pct,
    covered_count: covered,
    applicable_count: applicable,
  });
}

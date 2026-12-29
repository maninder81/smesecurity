/**
 * SCF crosswalk data, server-side only (reads src/data/scf-crosswalk.json,
 * written by scripts/extract-strm.py).
 *
 * The rows are the Secure Controls Framework's own mappings, used unmodified
 * under CC BY-ND 4.0. Keep the credit on any page that shows them.
 */

import fs from "fs";
import path from "path";
import { getAllControlsForSource } from "./loader";

export interface CrosswalkRow {
  fde_id: string;
  fde_name: string;
  scf_id: string;
  relationship: string;
  strength: number | null;
}

interface CrosswalkFramework {
  source_idx: number;
  name: string;
  rows: [string, string, string, string, number | null][];
}

let _frameworks: Map<number, CrosswalkFramework> | null = null;

function getFrameworks(): Map<number, CrosswalkFramework> {
  if (!_frameworks) {
    const file = path.join(process.cwd(), "src", "data", "scf-crosswalk.json");
    const data = JSON.parse(fs.readFileSync(file, "utf-8")) as { frameworks: CrosswalkFramework[] };
    _frameworks = new Map(data.frameworks.map((f) => [f.source_idx, f]));
  }
  return _frameworks;
}

export function hasCrosswalk(sourceIdx: number): boolean {
  return getFrameworks().has(sourceIdx);
}

/**
 * Map one framework's requirements to another through shared SCF controls.
 * A requirement counts as covered when at least one SCF control it relates to
 * is also mapped to the target. This count is ours, not an SCF score.
 */
export function compareFrameworks(fromIdx: number, toIdx: number) {
  const from = getFrameworks().get(fromIdx);
  if (!from) return null;

  const targetControls = new Set(
    getAllControlsForSource(toIdx).map((c) => c.id)
  );

  const summary: Record<string, number> = {
    equivalent: 0, subset_of: 0, superset_of: 0, intersects: 0, no_relationship: 0, total: 0,
  };
  const requirements = new Map<string, boolean>(); // requirement id → covered

  const mappings = from.rows.map(([fde_id, fde_name, scf_id, relationship, strength]) => {
    const covered_by_target = targetControls.has(scf_id);
    summary[relationship]++;
    summary.total++;
    if (relationship !== "no_relationship") {
      requirements.set(fde_id, (requirements.get(fde_id) ?? false) || covered_by_target);
    }
    return { fde_id, fde_name, scf_id, relationship, strength, covered_by_target };
  });

  const applicable_count = requirements.size;
  const covered_count = [...requirements.values()].filter(Boolean).length;

  return {
    name: from.name,
    mappings,
    summary,
    applicable_count,
    covered_count,
    coverage_pct: applicable_count ? Math.round((covered_count / applicable_count) * 100) : null,
  };
}

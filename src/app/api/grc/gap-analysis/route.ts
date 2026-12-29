import { NextRequest, NextResponse } from "next/server";
import { getScfSources, getSourceDisplayName } from "@/lib/grc/scf";
import { compareFrameworks } from "@/lib/grc/scf/crosswalk";

export const dynamic = "force-dynamic";

// GET /api/grc/gap-analysis?from=<source_idx>&to=<source_idx>
// Shows how framework A's requirements map to framework B through SCF controls.
export async function GET(req: NextRequest) {
  const fromIdx = Number(req.nextUrl.searchParams.get("from") || NaN);
  const toIdx = Number(req.nextUrl.searchParams.get("to") || NaN);

  const sources = getScfSources();
  const from = sources.find((s) => s.idx === fromIdx);
  const to = sources.find((s) => s.idx === toIdx);

  if (!from || !to || fromIdx === toIdx) {
    return NextResponse.json({ error: "Choose two different frameworks" }, { status: 400 });
  }

  const result = compareFrameworks(fromIdx, toIdx);
  const base = {
    from_idx: fromIdx,
    to_idx: toIdx,
    from_name: getSourceDisplayName(from),
    to_name: getSourceDisplayName(to),
  };

  if (!result) {
    return NextResponse.json({
      ...base,
      available: false,
      message: "No mapping is available for the selected framework",
      mappings: [],
      summary: { total: 0 },
      coverage_pct: null,
      covered_count: 0,
      applicable_count: 0,
    });
  }

  const { name, ...rest } = result;
  // Use the mapping's own title: it names the exact edition that was mapped.
  return NextResponse.json({ ...base, from_name: name, available: true, ...rest });
}

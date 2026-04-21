import { NextRequest, NextResponse } from "next/server";
import {
  getScfSource,
  getControlsForSource,
  getSourceDisplayName,
  SCF_DOMAINS,
} from "@/lib/grc/scf";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const idxParam = searchParams.get("source_idx");

  if (!idxParam || isNaN(Number(idxParam))) {
    return NextResponse.json(
      { error: "Missing or invalid source_idx parameter" },
      { status: 400 }
    );
  }

  const sourceIdx = Number(idxParam);
  const source = getScfSource(sourceIdx);

  if (!source) {
    return NextResponse.json({ error: "Source not found" }, { status: 404 });
  }

  const controls = getControlsForSource(sourceIdx);

  // Group by domain
  const byDomain: Record<
    string,
    { abbrev: string; name: string; controls: typeof controls }
  > = {};

  for (const c of controls) {
    if (!byDomain[c.domain]) {
      const domainDef = SCF_DOMAINS.find((d) => d.abbrev === c.domain);
      byDomain[c.domain] = {
        abbrev: c.domain,
        name: domainDef?.name ?? c.domain,
        controls: [],
      };
    }
    byDomain[c.domain].controls.push(c);
  }

  return NextResponse.json({
    source: {
      idx: source.idx,
      slug: source.slug,
      name: getSourceDisplayName(source),
      geo: source.geo,
      region: source.region,
      flag: source.flag,
      category: source.category,
      control_count: source.control_count,
      url: source.url,
      full_name: source.full_name,
    },
    total_controls: controls.length,
    domains: Object.values(byDomain).sort((a, b) =>
      a.abbrev.localeCompare(b.abbrev)
    ),
  });
}

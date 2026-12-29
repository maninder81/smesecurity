import { NextResponse } from "next/server";
import { getScfSources, getSourceDisplayName } from "@/lib/grc/scf";
import { hasCrosswalk } from "@/lib/grc/scf/crosswalk";

export const dynamic = "force-static";
export const revalidate = 86400; // 24 hours

// Lightweight shape for the marketplace listing
interface SourceListItem {
  idx: number;
  slug: string;
  name: string;
  short_source: string;
  geo: string;
  region: string;
  flag: string;
  category: string;
  control_count: number;
  has_strm: boolean;
  has_crosswalk: boolean;
  url: string | null;
}

export async function GET() {
  const sources = getScfSources();

  const list: SourceListItem[] = sources.map((s) => ({
    idx: s.idx,
    slug: s.slug,
    name: getSourceDisplayName(s),
    short_source: s.source,
    geo: s.geo,
    region: s.region,
    flag: s.flag,
    category: s.category,
    control_count: s.control_count,
    has_strm: s.has_strm,
    has_crosswalk: hasCrosswalk(s.idx),
    url: s.url,
  }));

  return NextResponse.json(
    { version: "2025.4", count: list.length, sources: list },
    {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
      },
    }
  );
}

"""
SCF 2025.4 STRM Extraction Script

Reads all STRM xlsx files from the STRM.zip archive and generates
src/data/scf-strm.json for use by scripts/import-strm.ts, plus the small
src/data/scf-crosswalk.json used by the gap analysis page.

Licensing: the spreadsheets come from the SCF's paid Excel bundle and quote
requirement text owned by ISO, PCI SSC, AICPA and others, so scf-strm.json must
stay out of the public repository. scf-crosswalk.json holds only what the page
shows (requirement number and title, SCF number, relationship, strength),
unmodified, under the SCF's CC BY-ND 4.0 licence. Do not edit those values.

The STRM (Set Theory Relationship Mapping) files map specific Focal Document
Elements (FDEs) from individual frameworks to SCF controls, with NIST IR 8477
relationship types (Equivalent, Subset Of, Superset Of, Intersects With,
Not Related To).

Prerequisites:
  pip install openpyxl

Usage:
  python scripts/extract-strm.py <strm-zip-path> [output-json]

  strm-zip-path   Path to STRM.zip, or the folder it was unpacked into
  output-json     Output path (default: src/data/scf-strm.json)

Example:
  python scripts/extract-strm.py "~/Downloads/STRM.zip"
"""

import sys
import json
import contextlib
import glob
import zipfile
import io
import re
import os
import os.path

try:
    import openpyxl
except ImportError:
    print("Error: openpyxl is required. Run: pip install openpyxl", file=sys.stderr)
    sys.exit(1)

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.stderr.reconfigure(encoding="utf-8", errors="replace")


# ── Relationship normalisation ─────────────────────────────────────────────

RELATIONSHIP_MAP = {
    "equivalent":       "equivalent",
    "equal":            "equivalent",
    "subset of":        "subset_of",
    "subset":           "subset_of",
    "superset of":      "superset_of",
    "superset":         "superset_of",
    "intersects with":  "intersects",
    "intersects":       "intersects",
    "no relationship":  "no_relationship",
    "not related to":   "no_relationship",
    "n/a":              None,    # skip rows with N/A relationship
}

def normalise_relationship(raw):
    """Normalise raw relationship string to a canonical value or None."""
    if not raw:
        return None
    key = re.sub(r"\s+", " ", str(raw).lower().strip())
    return RELATIONSHIP_MAP.get(key)


# ── Source matching ────────────────────────────────────────────────────────

def normalise_text(s):
    """Lower-case, strip punctuation, collapse whitespace."""
    s = re.sub(r"[^a-z0-9 ]", " ", str(s).lower())
    s = re.sub(r"\s+", " ", s)
    return s.strip()

STOPWORDS = {
    "the", "a", "an", "of", "for", "and", "in", "to", "with", "version",
    "v", "revision", "rev", "mapped", "levels", "maturity",
}

def word_jaccard(a, b):
    """Jaccard similarity between word sets (excluding stopwords)."""
    wa = set(normalise_text(a).split()) - STOPWORDS
    wb = set(normalise_text(b).split()) - STOPWORDS
    if not wa or not wb:
        return 0.0
    return len(wa & wb) / len(wa | wb)

# Files whose title is too close to another framework's for word matching.
SOURCE_OVERRIDES = {
    "scf-strm-americas-canada-osfi-b13.xlsx": "Canada OSFI B-13",
    "scf-strm-apac-nz-hisf-2025.xlsx": "New Zealand HISF 2022",
    "scf-strm-general-nist-800-53-r5-2.xlsx": "NIST 800-53 R5",
    "scf-strm-us-fed-glba-cfr-314.xlsx": "US GLBA CFR 314 2023",
    "scf-strm-us-state-va-cdpa.xlsx": "VA CDPA 2025",
}

# Files with no single matching framework in the SCF source list.
SKIP_FILES = {
    "scf-strm-data-privacy-management-principles.xlsx",
    "scf-strm-general-govramp.xlsx",  # one file, five separate GovRAMP levels
}

def find_override(filename, sources):
    """Return the source index for an overridden file, or None."""
    wanted = SOURCE_OVERRIDES.get(filename)
    if wanted is None:
        return None
    hits = [
        i for i, src in enumerate(sources)
        if re.sub(r"\s+", " ", src.get("col_header", "")).strip().endswith(wanted)
    ]
    if len(hits) != 1:
        raise SystemExit(f"Override for {filename}: expected 1 match for '{wanted}', got {hits}")
    return hits[0]


def find_best_source_match(focal_name, sources, min_score=0.20):
    """Return (source_idx, score) for the best matching source, or (None, 0)."""
    best_idx = None
    best_score = 0.0
    for idx, src in enumerate(sources):
        candidates = [
            src.get("full_name", ""),
            src.get("col_header", ""),
            src.get("source", ""),
        ]
        for candidate in candidates:
            score = word_jaccard(focal_name, candidate)
            if score > best_score:
                best_score = score
                best_idx = idx

    if best_score < min_score:
        return None, best_score
    return best_idx, best_score


# ── Excel parsing ──────────────────────────────────────────────────────────

def parse_strm_xlsx(data: bytes, filename: str):
    """
    Parse a STRM xlsx file and return (focal_name, focal_url, rows).

    rows = list of dicts:
      fde_id, fde_name, fde_desc, scf_id, relationship, rationale, strength, notes
    """
    wb = openpyxl.load_workbook(io.BytesIO(data), read_only=True)
    ws = wb.active

    focal_name = ""
    focal_url = ""
    rows = []
    last_fde = None  # (id, name, description) of the last requirement seen

    for row_idx, row in enumerate(ws.iter_rows(values_only=True)):
        if row_idx == 0:
            # Row 0: focal document name at col index 6 (after label at col 5)
            if len(row) > 6 and row[6]:
                focal_name = str(row[6]).strip()
        elif row_idx == 1:
            # Row 1: focal document URL at col index 6
            if len(row) > 6 and row[6]:
                focal_url = str(row[6]).strip()
        elif row_idx < 4:
            continue
        elif row_idx == 4:
            # Header row — skip
            continue
        else:
            # Data row: FDE#, FDE Name, FDE Desc, STRM Rationale, STRM Relationship,
            #           SCF Control Name, SCF #, SCF Desc, Strength, Notes
            if not row or len(row) < 7:
                continue

            fde_id   = str(row[0]).strip() if row[0] else ""
            fde_name = str(row[1]).strip() if row[1] else ""
            fde_desc = str(row[2]).strip() if row[2] else None
            # Condensed sheets merge the requirement cells over several
            # mappings, so only the first row of each group has them.
            if fde_id:
                last_fde = (fde_id, fde_name, fde_desc)
            elif last_fde and row[4] and row[6]:
                fde_id, fde_name, fde_desc = last_fde

            rationale = str(row[3]).strip() if row[3] else None
            rel_raw  = str(row[4]).strip() if row[4] else ""
            scf_id   = str(row[6]).strip() if row[6] else ""

            # Strength is at col 8, notes at col 9
            strength = None
            if len(row) > 8 and row[8] is not None:
                try:
                    strength = int(str(row[8]).strip())
                except (ValueError, TypeError):
                    pass
            notes = str(row[9]).strip() if len(row) > 9 and row[9] else None

            # Skip header-like rows or empty rows
            if not fde_id or not scf_id or fde_id == "FDE #" or scf_id == "SCF #":
                continue

            relationship = normalise_relationship(rel_raw)
            if relationship is None:
                continue  # skip N/A or unrecognised

            rows.append({
                "fde_id":      fde_id,
                "fde_name":    fde_name,
                "fde_desc":    fde_desc,
                "scf_id":      scf_id,
                "relationship": relationship,
                "rationale":   rationale,
                "strength":    strength,
                "notes":       notes,
            })

    wb.close()
    return focal_name, focal_url, rows


# ── Main ──────────────────────────────────────────────────────────────────

def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)

    zip_path = sys.argv[1]
    output_path = sys.argv[2] if len(sys.argv) > 2 else os.path.join(
        os.path.dirname(__file__), "..", "src", "data", "scf-strm.json"
    )
    output_path = os.path.normpath(output_path)

    # Load SCF sources for matching
    scf_json_path = os.path.join(os.path.dirname(__file__), "..", "src", "data", "scf-2025.4.json")
    scf_json_path = os.path.normpath(scf_json_path)
    if not os.path.exists(scf_json_path):
        print(f"Error: SCF JSON not found at {scf_json_path}", file=sys.stderr)
        print("Run scripts/extract-scf.py first.", file=sys.stderr)
        sys.exit(1)

    print(f"Loading SCF sources from {scf_json_path} ...")
    with open(scf_json_path, encoding="utf-8") as f:
        scf_data = json.load(f)
    sources = scf_data["sources"]
    print(f"  {len(sources)} sources loaded")

    result_files = []
    total_rows = 0
    unmatched = []

    print(f"\nReading STRM files: {zip_path}")
    if os.path.isdir(zip_path):
        found = sorted(glob.glob(os.path.join(zip_path, "**", "*.xlsx"), recursive=True))
        read = lambda n: open(n, "rb").read()
        archive = contextlib.nullcontext()
    else:
        archive = zipfile.ZipFile(zip_path, "r")
        found = sorted(n for n in archive.namelist() if n.endswith(".xlsx"))
        read = archive.read

    with archive:
        xlsx_names = [n for n in found if os.path.basename(n) not in SKIP_FILES]
        print(f"  {len(found)} files found, {len(found) - len(xlsx_names)} skipped on purpose\n")

        for fname in xlsx_names:
            short = os.path.basename(fname)
            data = read(fname)

            focal_name, focal_url, rows = parse_strm_xlsx(data, short)

            # Match to SCF source
            src_idx, score = find_override(short, sources), 1.0
            if src_idx is None:
                src_idx, score = find_best_source_match(focal_name, sources)

            if src_idx is None:
                print(f"  ⚠  UNMATCHED: {short} (focal='{focal_name[:50]}', score={score:.2f})")
                unmatched.append(short)
                continue

            src = sources[src_idx]
            print(
                f"  ✓ {short[:45]:<45}"
                f"  → idx={src_idx:3d} ({src.get('full_name','')[:40]})  "
                f"score={score:.2f}  rows={len(rows)}"
            )

            result_files.append({
                "source_idx":  src_idx,
                "filename":    short,
                "focal_name":  focal_name,
                "focal_url":   focal_url,
                "match_score": round(score, 3),
                "rows":        rows,
            })
            total_rows += len(rows)

    print(f"\n{'─'*60}")
    print(f"  Matched:   {len(result_files)}/{len(xlsx_names)} STRM files")
    print(f"  Unmatched: {len(unmatched)}")
    print(f"  Total mapping rows: {total_rows:,}")

    if unmatched:
        print(f"\n  Unmatched files:")
        for u in unmatched:
            print(f"    - {u}")

    by_source = {}
    for f in result_files:
        by_source.setdefault(f["source_idx"], []).append(f["filename"])
    clashes = {k: v for k, v in by_source.items() if len(v) > 1}
    if clashes:
        raise SystemExit(f"Two files matched the same framework, add an override: {clashes}")

    output = {
        "version": "2025.4",
        "generated_at": __import__("datetime").datetime.utcnow().isoformat() + "Z",
        "total_files": len(result_files),
        "total_rows": total_rows,
        "files": result_files,
    }

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, separators=(",", ":"))

    crosswalk = {
        "version": "2025.4",
        "copyright": "Secure Controls Framework Council, LLC",
        "license": "CC BY-ND 4.0",
        "license_url": "https://creativecommons.org/licenses/by-nd/4.0/legalcode.en",
        "source_url": "https://securecontrolsframework.com",
        "columns": ["fde_id", "fde_name", "scf_id", "relationship", "strength"],
        "frameworks": [
            {
                "source_idx": f["source_idx"],
                "name": f["focal_name"],
                "rows": [
                    [r["fde_id"], r["fde_name"], r["scf_id"], r["relationship"], r["strength"]]
                    for r in f["rows"]
                ],
            }
            for f in result_files
        ],
    }
    crosswalk_path = os.path.join(os.path.dirname(output_path), "scf-crosswalk.json")
    with open(crosswalk_path, "w", encoding="utf-8") as f:
        json.dump(crosswalk, f, ensure_ascii=False, separators=(",", ":"))
    print(f"  Written to {crosswalk_path} ({os.path.getsize(crosswalk_path) // 1024} KB)")

    size_kb = os.path.getsize(output_path) // 1024
    print(f"\n  ✅ Written to {output_path} ({size_kb} KB)")
    print("  Next step: npx tsx scripts/import-strm.ts")


if __name__ == "__main__":
    main()

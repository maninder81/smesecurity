#!/usr/bin/env python3
"""
Extract SCF 2025.4 data from Excel to compact JSON for use in smesecurity.com
Usage: python scripts/extract-scf.py <path-to-scf-xlsx> <output-json-path>

Generates src/data/scf-2025.4.json
"""

import json
import sys
import os
import re
import openpyxl

def clean(v, max_len=2000):
    if v is None:
        return None
    s = str(v).strip()
    if not s or s.lower() == 'none':
        return None
    # Normalize whitespace / newlines
    s = re.sub(r'\r?\n', '\n', s)
    s = re.sub(r'  +', ' ', s)
    return s[:max_len] if max_len else s

def domain_abbrev(name):
    """Map SCF domain name to its 3-letter abbreviation."""
    abbrevs = {
        "Cybersecurity & Data Protection Governance": "GOV",
        "Artificial Intelligence & Autonomous Technologies": "AAT",
        "Asset Management": "AST",
        "Business Continuity & Disaster Recovery": "BCD",
        "Capacity & Performance Planning": "CAP",
        "Change Management": "CHG",
        "Cloud Security": "CLD",
        "Compliance": "CPL",
        "Configuration Management": "CFG",
        "Continuous Monitoring": "MON",
        "Cryptographic Protections": "CRY",
        "Data Classification & Handling": "DCH",
        "Embedded Technology": "EMB",
        "Endpoint Security": "END",
        "Human Resources Security": "HRS",
        "Identification & Authentication": "IAC",
        "Incident Response": "IRO",
        "Information Assurance": "IAO",
        "Maintenance": "MNT",
        "Mobile Device Management": "MDM",
        "Network Security": "NET",
        "Physical & Environmental Security": "PES",
        "Data Privacy": "PRI",
        "Project & Resource Management": "PRM",
        "Risk Management": "RSK",
        "Secure Engineering & Architecture": "SEA",
        "Security Operations": "OPS",
        "Security Awareness & Training": "SAT",
        "Technology Development & Acquisition": "TDA",
        "Third-Party Management": "TPM",
        "Threat Management": "THR",
        "Vulnerability & Patch Management": "VPM",
        "Web Security": "WEB",
    }
    # Fuzzy match - strip trailing spaces
    n = name.strip().rstrip()
    for k, v in abbrevs.items():
        if k.lower() in n.lower() or n.lower() in k.lower():
            return v
    # Fallback: extract prefix from SCF# column
    return n[:3].upper()


def main():
    if len(sys.argv) < 3:
        print("Usage: python extract-scf.py <scf-xlsx> <output.json>")
        sys.exit(1)

    xlsx_path = sys.argv[1]
    out_path = sys.argv[2]

    print(f"Loading {xlsx_path} ...")
    wb = openpyxl.load_workbook(xlsx_path, read_only=True, data_only=True)

    # ── 1. Extract Authoritative Sources ─────────────────────────────────
    print("Extracting authoritative sources ...")
    ws_src = wb['Authoritative Sources']
    sources = []
    for i, row in enumerate(ws_src.iter_rows(values_only=True)):
        if i == 0:
            continue  # skip header
        if not row[0]:
            continue
        sources.append({
            "geo": clean(row[0]),
            "col_header": clean(row[1]),
            "source": clean(row[2]),
            "full_name": clean(row[3]),
            "url": clean(row[4]),
            "has_strm": bool(row[5]),
        })

    print(f"  {len(sources)} authoritative sources")

    # ── 2. Extract SCF Controls ───────────────────────────────────────────
    print("Extracting SCF controls ...")
    ws_scf = wb['SCF 2025.4']

    # Read header row to build column-index → source mapping
    header_row = None
    all_rows = []
    for i, row in enumerate(ws_scf.iter_rows(values_only=True)):
        if i == 0:
            header_row = row
        else:
            all_rows.append(row)

    # Build a map: clean(header_cell) → column_index (0-based)
    header_map = {}
    for ci, cell in enumerate(header_row):
        h = clean(cell, 200)
        if h:
            # Normalize multi-line headers for matching
            h_norm = h.replace('\n', ' ').replace('  ', ' ').strip()
            header_map[ci] = h_norm

    # Build source column index mapping (col_header → col_index in SCF sheet)
    # The source col_header must match the SCF sheet header
    source_col_map = {}  # source_index (in sources list) → scf_col_index
    for src_idx, src in enumerate(sources):
        src_header = src['col_header']
        if not src_header:
            continue
        src_norm = src_header.replace('\n', ' ').replace('  ', ' ').strip()
        # Find matching column in the SCF sheet headers
        best_col = None
        for col_idx, h in header_map.items():
            # Exact normalized match
            if h == src_norm:
                best_col = col_idx
                break
            # Partial match: all words of src_norm appear in h
            src_words = set(src_norm.lower().split())
            h_words = set(h.lower().split())
            if src_words and src_words.issubset(h_words):
                best_col = col_idx
                break
        if best_col is not None:
            source_col_map[src_idx] = best_col

    print(f"  Matched {len(source_col_map)}/{len(sources)} sources to SCF columns")

    # Parse each SCF control row
    controls = []
    current_domain = None
    for row in all_rows:
        scf_num = clean(row[2])
        if not scf_num:
            continue

        domain_raw = clean(row[0])
        if domain_raw:
            current_domain = domain_raw

        # Build compact framework mapping: list of source_indices that have a value
        fw_refs = []
        for src_idx, col_idx in source_col_map.items():
            if col_idx < len(row) and row[col_idx] is not None:
                val = clean(row[col_idx], 200)
                if val:
                    fw_refs.append(src_idx)

        # Determine if this is a parent or sub-control
        is_sub = '.' in scf_num

        ctrl = {
            "id": scf_num,
            "domain": domain_abbrev(current_domain) if current_domain else scf_num[:3],
            "name": clean(row[1], 200),
            "desc": clean(row[3], 1000),
            "cadence": clean(row[4], 50),
            "guidance_xs": clean(row[6], 800),   # Micro-Small <10
            "guidance_s": clean(row[7], 800),    # Small 10-49
            "guidance_m": clean(row[8], 800),    # Medium 50-249
            "question": clean(row[11], 400),
            "weight": int(row[12]) if row[12] and str(row[12]).isdigit() else None,
            "is_sub": is_sub,
            "fw": fw_refs,  # list of source indices
        }
        controls.append(ctrl)

    print(f"  {len(controls)} SCF controls extracted")
    parent_count = sum(1 for c in controls if not c['is_sub'])
    sub_count = sum(1 for c in controls if c['is_sub'])
    print(f"  {parent_count} parent controls, {sub_count} sub-controls")

    # ── 3. Extract Evidence Request List ─────────────────────────────────
    print("Extracting evidence requests ...")
    ws_erl = wb['Evidence Request List 2025.4']
    erl = []
    for i, row in enumerate(ws_erl.iter_rows(values_only=True)):
        if i == 0:
            continue
        if not row[0]:
            continue
        erl.append({
            "id": clean(row[0], 20),
            "title": clean(row[1], 200),
            "desc": clean(row[2], 400),
        })
    print(f"  {len(erl)} evidence request items")

    # ── 4. Extract Risk Catalog ───────────────────────────────────────────
    print("Extracting risk catalog ...")
    ws_risk = wb['Risk Catalog']
    risks = []
    for i, row in enumerate(ws_risk.iter_rows(values_only=True)):
        if i == 0:
            continue
        if not row[0]:
            continue
        risks.append({
            "id": clean(row[0], 20),
            "name": clean(row[1], 200),
            "desc": clean(row[2], 400) if len(row) > 2 else None,
        })
    print(f"  {len(risks)} risk catalog items")

    # ── 5. Extract Threat Catalog ─────────────────────────────────────────
    print("Extracting threat catalog ...")
    ws_thr = wb['Threat Catalog']
    threats = []
    for i, row in enumerate(ws_thr.iter_rows(values_only=True)):
        if i == 0:
            continue
        if not row[0]:
            continue
        threats.append({
            "id": clean(row[0], 20),
            "name": clean(row[1], 200),
            "desc": clean(row[2], 400) if len(row) > 2 else None,
        })
    print(f"  {len(threats)} threat catalog items")

    # ── 6. Assemble output ────────────────────────────────────────────────
    output = {
        "version": "2025.4",
        "generated": "2025",
        "sources": sources,
        "source_col_map": {str(k): v for k, v in source_col_map.items()},
        "controls": controls,
        "erl": erl,
        "risks": risks,
        "threats": threats,
    }

    # Ensure output directory exists
    os.makedirs(os.path.dirname(out_path), exist_ok=True)

    print(f"Writing to {out_path} ...")
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(output, f, ensure_ascii=False, separators=(',', ':'))

    size_kb = os.path.getsize(out_path) / 1024
    print(f"Done! Output size: {size_kb:.0f} KB")

    # Stats
    total_mappings = sum(len(c['fw']) for c in controls)
    print(f"Total control-framework mappings: {total_mappings:,}")


if __name__ == '__main__':
    main()

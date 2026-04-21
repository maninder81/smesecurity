-- ═══════════════════════════════════════════════════════════════════════════
-- SME Security — STRM Details Schema
-- Migration: 002_strm_details.sql
--
-- Adds granular STRM (Set Theory Relationship Mapping) data.
-- Run after 001_scf_schema.sql and after import-scf.ts has populated the
-- scf_sources and scf_controls tables.
--
-- Run via: supabase db push  OR  psql -f 002_strm_details.sql
-- ═══════════════════════════════════════════════════════════════════════════

-- ── STRM Details (granular FDE → SCF control mappings) ────────────────────
--
-- Each row represents one STRM mapping:
--   A specific Focal Document Element (FDE) from a framework
--   maps to a specific SCF control with a NIST IR 8477 relationship type.
--
-- FDE = a specific requirement/control in the mapped framework
-- (e.g., Essential Eight ML1-P1 "Patch applications")

CREATE TABLE IF NOT EXISTS scf_strm_details (
  id            BIGSERIAL PRIMARY KEY,
  source_id     INTEGER NOT NULL REFERENCES scf_sources(id) ON DELETE CASCADE,
  fde_id        TEXT NOT NULL,          -- framework element ID (e.g. "ML1-P1")
  fde_name      TEXT NOT NULL,          -- element name (e.g. "Patch applications")
  fde_desc      TEXT,                   -- element description
  scf_id        TEXT NOT NULL REFERENCES scf_controls(scf_id) ON DELETE CASCADE,
  -- NIST IR 8477 relationship type (normalised)
  relationship  TEXT NOT NULL,          -- equivalent|subset_of|superset_of|intersects|no_relationship
  rationale     TEXT,                   -- STRM rationale (Functional | Procedural | etc.)
  strength      SMALLINT,               -- 1-10 strength of relationship
  notes         TEXT,
  UNIQUE(source_id, fde_id, scf_id)
);

-- Indices for common query patterns
CREATE INDEX IF NOT EXISTS idx_strm_source   ON scf_strm_details(source_id);
CREATE INDEX IF NOT EXISTS idx_strm_scf      ON scf_strm_details(scf_id);
CREATE INDEX IF NOT EXISTS idx_strm_rel      ON scf_strm_details(relationship);
CREATE INDEX IF NOT EXISTS idx_strm_fde      ON scf_strm_details(source_id, fde_id);

-- Row Level Security (public read, same as other SCF tables)
ALTER TABLE scf_strm_details ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read scf_strm_details"
  ON scf_strm_details FOR SELECT USING (true);

-- ── Back-fill scf_framework_mappings.strm_type ────────────────────────────
--
-- After import-strm.ts is run, update the basic strm_type column in
-- scf_framework_mappings using the most specific relationship from strm_details.
--
-- Precedence: equivalent > subset_of > superset_of > intersects > no_relationship
--
-- Run this separately after import-strm.ts:
--
-- UPDATE scf_framework_mappings m
-- SET strm_type = (
--   SELECT
--     CASE MIN(
--       CASE relationship
--         WHEN 'equivalent'       THEN 1
--         WHEN 'subset_of'        THEN 2
--         WHEN 'superset_of'      THEN 3
--         WHEN 'intersects'       THEN 4
--         WHEN 'no_relationship'  THEN 5
--         ELSE 6
--       END
--     )
--       WHEN 1 THEN 'equivalent'
--       WHEN 2 THEN 'subset_of'
--       WHEN 3 THEN 'superset_of'
--       WHEN 4 THEN 'intersects'
--       WHEN 5 THEN 'no_relationship'
--       ELSE NULL
--     END
--   FROM scf_strm_details d
--   WHERE d.source_id = m.source_id AND d.scf_id = m.scf_id
-- )
-- WHERE m.strm_type IS NULL;

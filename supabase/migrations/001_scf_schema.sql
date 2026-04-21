-- ═══════════════════════════════════════════════════════════════════════════
-- SME Security — SCF 2025.4 Database Schema
-- Migration: 001_scf_schema.sql
--
-- This schema stores the Secure Controls Framework (SCF) 2025.4 data.
-- All scf_* tables are READ-ONLY reference data seeded by the import script.
-- They are never modified by user actions.
--
-- Run once via: supabase db push  OR  psql -f 001_scf_schema.sql
-- ═══════════════════════════════════════════════════════════════════════════

-- ── SCF Domains ────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS scf_domains (
  abbrev        TEXT PRIMARY KEY,          -- e.g. "GOV", "NET"
  name          TEXT NOT NULL,             -- e.g. "Network Security"
  sort_order    SMALLINT NOT NULL DEFAULT 0
);

-- ── SCF Authoritative Sources (261 frameworks/laws/regulations) ────────────

CREATE TABLE IF NOT EXISTS scf_sources (
  id            SERIAL PRIMARY KEY,
  scf_idx       INTEGER NOT NULL UNIQUE,   -- 0-based index matching JSON file
  geo           TEXT NOT NULL,             -- General | US | EMEA | APAC | Americas
  col_header    TEXT NOT NULL,             -- exact column header from SCF Excel
  source        TEXT,                      -- short source name
  full_name     TEXT NOT NULL,             -- full authoritative source name
  url           TEXT,                      -- official URL
  has_strm      BOOLEAN NOT NULL DEFAULT FALSE,
  -- Derived / enriched
  slug          TEXT NOT NULL UNIQUE,      -- scf-{idx}
  region        TEXT NOT NULL DEFAULT 'global', -- au|us|eu|gb|ca|in|sg|my|nz|ae|za|global
  category      TEXT NOT NULL DEFAULT 'best_practice', -- regulatory|best_practice|certification|insurance
  control_count INTEGER NOT NULL DEFAULT 0
);

-- ── SCF Controls (1,450+ rows) ─────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS scf_controls (
  scf_id        TEXT PRIMARY KEY,          -- e.g. "GOV-01", "NET-04.2"
  domain_abbrev TEXT NOT NULL REFERENCES scf_domains(abbrev),
  name          TEXT NOT NULL,
  description   TEXT,
  cadence       TEXT,                      -- Annual | Semi-Annual | Quarterly | etc.
  guidance_xs   TEXT,                      -- <10 staff
  guidance_s    TEXT,                      -- 10-49 staff
  guidance_m    TEXT,                      -- 50-249 staff
  guidance_l    TEXT,                      -- 250-999 staff
  guidance_e    TEXT,                      -- >1000 staff
  control_question TEXT,
  weight        SMALLINT,                  -- 1-10
  is_sub        BOOLEAN NOT NULL DEFAULT FALSE,
  version       TEXT NOT NULL DEFAULT '2025.4',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── SCF Framework Mappings (control → source cross-reference) ──────────────

CREATE TABLE IF NOT EXISTS scf_framework_mappings (
  id            BIGSERIAL PRIMARY KEY,
  scf_id        TEXT NOT NULL REFERENCES scf_controls(scf_id),
  source_id     INTEGER NOT NULL REFERENCES scf_sources(id),
  -- STRM relationship type (if available)
  strm_type     TEXT,  -- Equivalent | Subset | Superset | Intersecting | Not Related
  strm_rationale TEXT,
  UNIQUE(scf_id, source_id)
);

-- ── Evidence Request List (272 items) ─────────────────────────────────────

CREATE TABLE IF NOT EXISTS scf_evidence_requests (
  erl_id        TEXT PRIMARY KEY,          -- e.g. "E-GOV-01"
  title         TEXT NOT NULL,
  description   TEXT,
  version       TEXT NOT NULL DEFAULT '2025.4'
);

-- ── Risk Catalog ──────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS scf_risks (
  risk_id       TEXT PRIMARY KEY,          -- e.g. "R-AC-1"
  name          TEXT NOT NULL,
  description   TEXT,
  version       TEXT NOT NULL DEFAULT '2025.4'
);

-- ── Threat Catalog ────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS scf_threats (
  threat_id     TEXT PRIMARY KEY,          -- e.g. "NT-1", "MT-3"
  name          TEXT NOT NULL,
  description   TEXT,
  version       TEXT NOT NULL DEFAULT '2025.4'
);

-- ── Organisation Framework Selections (updated from Part 2) ───────────────

CREATE TABLE IF NOT EXISTS grc_org_frameworks (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id              UUID NOT NULL,
  -- Can reference either a legacy slug OR a scf_source
  definition_slug     TEXT,               -- legacy: "gdpr-lite", "cis-controls-lite", etc.
  scf_source_id       INTEGER REFERENCES scf_sources(id),
  name                TEXT NOT NULL,      -- display name
  target_maturity     SMALLINT,           -- 1-5 CMM target
  is_active           BOOLEAN NOT NULL DEFAULT TRUE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_framework_source CHECK (
    definition_slug IS NOT NULL OR scf_source_id IS NOT NULL
  )
);

-- ── Indices ───────────────────────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_scf_controls_domain   ON scf_controls(domain_abbrev);
CREATE INDEX IF NOT EXISTS idx_scf_controls_is_sub   ON scf_controls(is_sub);
CREATE INDEX IF NOT EXISTS idx_scf_mappings_source   ON scf_framework_mappings(source_id);
CREATE INDEX IF NOT EXISTS idx_scf_mappings_control  ON scf_framework_mappings(scf_id);
CREATE INDEX IF NOT EXISTS idx_scf_sources_region    ON scf_sources(region);
CREATE INDEX IF NOT EXISTS idx_scf_sources_category  ON scf_sources(category);
CREATE INDEX IF NOT EXISTS idx_grc_org_fw_org        ON grc_org_frameworks(org_id);

-- ── Row Level Security ────────────────────────────────────────────────────

-- SCF reference tables are public read
ALTER TABLE scf_domains ENABLE ROW LEVEL SECURITY;
ALTER TABLE scf_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE scf_controls ENABLE ROW LEVEL SECURITY;
ALTER TABLE scf_framework_mappings ENABLE ROW LEVEL SECURITY;
ALTER TABLE scf_evidence_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE scf_risks ENABLE ROW LEVEL SECURITY;
ALTER TABLE scf_threats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read scf_domains" ON scf_domains FOR SELECT USING (true);
CREATE POLICY "public read scf_sources" ON scf_sources FOR SELECT USING (true);
CREATE POLICY "public read scf_controls" ON scf_controls FOR SELECT USING (true);
CREATE POLICY "public read scf_mappings" ON scf_framework_mappings FOR SELECT USING (true);
CREATE POLICY "public read scf_erl" ON scf_evidence_requests FOR SELECT USING (true);
CREATE POLICY "public read scf_risks" ON scf_risks FOR SELECT USING (true);
CREATE POLICY "public read scf_threats" ON scf_threats FOR SELECT USING (true);

-- grc_org_frameworks: org-scoped
ALTER TABLE grc_org_frameworks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "org members read grc_org_frameworks"
  ON grc_org_frameworks FOR SELECT
  USING (
    org_id IN (
      SELECT org_id FROM grc_team_members WHERE user_id = auth.uid()
    )
  );
CREATE POLICY "org owners write grc_org_frameworks"
  ON grc_org_frameworks FOR ALL
  USING (
    org_id IN (
      SELECT org_id FROM grc_team_members
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  );

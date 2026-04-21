/**
 * VA Scanner Orchestrator — runs all 8 scan categories and aggregates results.
 */

import type { Finding } from "../scan-utils";
import { normaliseDomain, normaliseUrl, calculateGrade } from "../scan-utils";
import { checkSecurityHeaders } from "./security-headers";
import { checkSslDeep } from "./ssl-deep";
import { checkCors } from "./cors-check";
import { checkCookies } from "./cookie-audit";
import { checkFileExposure } from "./file-exposure";
import { checkInfoDisclosure } from "./info-disclosure";
import { checkTechFingerprint, type Technology } from "./tech-fingerprint";
import { checkOpenPorts } from "./port-scan";

// ── Types ────────────────────────────────────────────────────────────────────

export interface CategoryResult {
  name: string;
  grade: string;
  score: number;
  findings: Finding[];
  durationMs: number;
}

export interface VAScanResponse {
  target: string;
  url: string;
  scannedAt: string;
  overallGrade: string;
  overallScore: number;
  categories: CategoryResult[];
  allFindings: Finding[];
  technologies: Technology[];
  totalDurationMs: number;
}

// ── Category runner helper ───────────────────────────────────────────────────

async function runCategory(
  name: string,
  fn: () => Promise<Finding[]>
): Promise<CategoryResult> {
  const start = Date.now();
  try {
    const findings = await fn();
    const { grade, score } = calculateGrade(findings);
    return { name, grade, score, findings, durationMs: Date.now() - start };
  } catch {
    const errorFinding: Finding = {
      id: `err-${name.toLowerCase().replace(/\s+/g, "-")}`,
      title: `${name} check failed`,
      severity: "info",
      category: name,
      description: "This check encountered an error and could not be completed.",
      technical_detail: "Unexpected error during scan.",
      remediation: "",
      evidence: "",
      grc_control_codes: [],
    };
    return {
      name,
      grade: "N/A",
      score: 0,
      findings: [errorFinding],
      durationMs: Date.now() - start,
    };
  }
}

// ── Main scan orchestrator ───────────────────────────────────────────────────

export async function runVAScan(target: string): Promise<VAScanResponse> {
  const globalStart = Date.now();

  const domain = normaliseDomain(target);
  const url = normaliseUrl(target);

  // ── Phase 1: Tech fingerprint first (feeds CVE lookup, results shared) ───
  const techStart = Date.now();
  let technologies: Technology[] = [];
  let techFindings: Finding[] = [];
  try {
    const techResult = await checkTechFingerprint(url);
    technologies = techResult.technologies;
    techFindings = techResult.findings;
  } catch {
    // Fingerprinting failed — continue without it
  }

  const techCategory: CategoryResult = {
    name: "Technology Stack",
    grade: calculateGrade(techFindings).grade,
    score: calculateGrade(techFindings).score,
    findings: techFindings,
    durationMs: Date.now() - techStart,
  };

  // ── Phase 2: Run remaining 7 categories in parallel ─────────────────────
  const [
    headersResult,
    sslResult,
    corsResult,
    cookiesResult,
    fileResult,
    infoResult,
    portsResult,
  ] = await Promise.all([
    runCategory("Security Headers", () => checkSecurityHeaders(url)),
    runCategory("SSL / TLS", () => checkSslDeep(url)),
    runCategory("CORS Policy", () => checkCors(url)),
    runCategory("Cookie Security", () => checkCookies(url)),
    runCategory("File Exposure", () => checkFileExposure(url)),
    runCategory("Information Disclosure", () => checkInfoDisclosure(url)),
    runCategory("Open Ports", () => checkOpenPorts(domain)),
  ]);

  // ── Aggregate ────────────────────────────────────────────────────────────
  const categories: CategoryResult[] = [
    headersResult,
    sslResult,
    corsResult,
    cookiesResult,
    fileResult,
    infoResult,
    techCategory,
    portsResult,
  ];

  const allFindings = categories.flatMap((c) => c.findings);
  const { grade: overallGrade, score: overallScore } = calculateGrade(allFindings);

  return {
    target: domain,
    url,
    scannedAt: new Date().toISOString(),
    overallGrade,
    overallScore,
    categories,
    allFindings,
    technologies,
    totalDurationMs: Date.now() - globalStart,
  };
}

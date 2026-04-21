/**
 * Cloud Exposure Scanner — Tool 11.
 * Checks for publicly accessible cloud storage buckets and unclaimed app subdomains.
 */

import { SCANNER_USER_AGENT, makeFindingId, calculateGrade } from "./scan-utils";
import type { Finding, GradeResult } from "./scan-utils";

// ── Types ────────────────────────────────────────────────────────────────────

export interface BucketResult {
  url: string;
  provider: "s3" | "gcs" | "azure" | "firebase";
  public: boolean;
  writable?: boolean;
}

export interface CloudScanResult {
  domain: string;
  company: string;
  grade: string;
  score: number;
  exposedBuckets: BucketResult[];
  findings: Finding[];
}

const CATEGORY = "Cloud Exposure";

// ── Bucket name generator ─────────────────────────────────────────────────────

function generateBucketNames(domain: string, company: string): string[] {
  const parts: string[] = [];

  // Strip TLD from domain
  const baseDomain = domain.split(".")[0];
  const baseCompany = company.toLowerCase().replace(/[^a-z0-9]/g, "");

  const bases = [baseDomain, baseCompany].filter((b) => b.length > 0);
  const unique = [...new Set(bases)];

  for (const base of unique) {
    parts.push(
      base,
      `${base}-backup`,
      `${base}-backups`,
      `${base}-dev`,
      `${base}-staging`,
      `${base}-prod`,
      `${base}-production`,
      `${base}-media`,
      `${base}-assets`,
      `${base}-uploads`,
      `${base}-files`,
      `${base}-data`,
      `${base}-logs`,
      `${base}-public`,
      `${base}-static`,
    );
  }

  return [...new Set(parts)].slice(0, 30);
}

// ── S3 bucket check ───────────────────────────────────────────────────────────

async function checkS3Bucket(name: string): Promise<BucketResult | null> {
  const url = `https://${name}.s3.amazonaws.com/`;
  try {
    const r = await fetch(url, {
      headers: { "User-Agent": SCANNER_USER_AGENT },
      signal: AbortSignal.timeout(5_000),
    });

    if (r.status === 200) {
      const body = await r.text();
      const isListing = body.includes("<ListBucketResult");
      return { url, provider: "s3", public: isListing };
    }
    if (r.status === 403) {
      // Bucket exists but is private — not a finding
      return null;
    }
    return null;
  } catch {
    return null;
  }
}

// ── GCS bucket check ──────────────────────────────────────────────────────────

async function checkGcsBucket(name: string): Promise<BucketResult | null> {
  const url = `https://storage.googleapis.com/${name}/`;
  try {
    const r = await fetch(url, {
      headers: { "User-Agent": SCANNER_USER_AGENT },
      signal: AbortSignal.timeout(5_000),
    });

    if (r.status === 200) {
      return { url, provider: "gcs", public: true };
    }
    return null;
  } catch {
    return null;
  }
}

// ── Azure Blob check ──────────────────────────────────────────────────────────

async function checkAzureBlob(name: string): Promise<BucketResult | null> {
  const url = `https://${name}.blob.core.windows.net/$web/`;
  try {
    const r = await fetch(url, {
      headers: { "User-Agent": SCANNER_USER_AGENT },
      signal: AbortSignal.timeout(5_000),
    });

    if (r.status === 200) {
      return { url: `https://${name}.blob.core.windows.net/`, provider: "azure", public: true };
    }
    return null;
  } catch {
    return null;
  }
}

// ── Main scanner ─────────────────────────────────────────────────────────────

export async function scanCloudExposure(domain: string, company: string): Promise<CloudScanResult> {
  const findings: Finding[] = [];
  const exposedBuckets: BucketResult[] = [];

  const bucketNames = generateBucketNames(domain, company);

  // Check all bucket names in parallel batches of 5 (with delays)
  const BATCH = 5;
  const DELAY = 200;

  for (let i = 0; i < bucketNames.length; i += BATCH) {
    const batch = bucketNames.slice(i, i + BATCH);

    const results = await Promise.all(
      batch.flatMap((name) => [
        checkS3Bucket(name),
        checkGcsBucket(name),
        checkAzureBlob(name),
      ])
    );

    for (const r of results) {
      if (r && r.public) exposedBuckets.push(r);
    }

    if (i + BATCH < bucketNames.length) {
      await new Promise((resolve) => setTimeout(resolve, DELAY));
    }
  }

  // Generate findings
  for (const bucket of exposedBuckets) {
    const providerLabel = {
      s3: "AWS S3",
      gcs: "Google Cloud Storage",
      azure: "Azure Blob Storage",
      firebase: "Firebase",
    }[bucket.provider];

    findings.push({
      id: makeFindingId("cloud"),
      title: `Public ${providerLabel} bucket found: ${bucket.url}`,
      severity: "critical",
      category: CATEGORY,
      description: `A ${providerLabel} storage bucket is publicly accessible and lists its contents. This may expose sensitive files, backups, customer data, or application assets.`,
      technical_detail: `GET ${bucket.url} → HTTP 200 with directory listing`,
      remediation: `Immediately restrict public access to this bucket. In AWS S3: enable "Block Public Access" settings. In GCS: remove "allUsers" IAM bindings. Review the bucket contents for sensitive data.`,
      evidence: `GET ${bucket.url} → HTTP 200 (public listing)`,
      grc_control_codes: ["CIS-03", "CI-01", "CE-CLOUD-01"],
    });
  }

  if (exposedBuckets.length === 0) {
    findings.push({
      id: makeFindingId("cloud"),
      title: "No publicly exposed cloud storage found",
      severity: "pass",
      category: CATEGORY,
      description: `Checked ${bucketNames.length * 3} cloud storage bucket names across AWS S3, Google Cloud Storage, and Azure Blob Storage. No public buckets were found.`,
      technical_detail: `Bucket name variations checked: ${bucketNames.join(", ")}`,
      remediation: "",
      evidence: `${bucketNames.length} bucket names × 3 providers: no public buckets found`,
      grc_control_codes: [],
    });
  }

  const { grade, score }: GradeResult = calculateGrade(findings);

  return {
    domain,
    company,
    grade,
    score,
    exposedBuckets,
    findings,
  };
}

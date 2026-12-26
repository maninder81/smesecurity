/**
 * File Exposure Check — Category 5 of the VA Scanner.
 * Probes sensitive paths to detect accidentally exposed files.
 */

import type { Finding } from "../scan-utils";
import { SCANNER_USER_AGENT, makeFindingId } from "../scan-utils";
import { mapFindingToControls } from "../grc-mapper";
import { getCatchAllBody, looksLikeHtml, readSnippet } from "../probe";

const CATEGORY = "File Exposure";

interface SensitiveFile {
  path: string;
  description: string;
  severity: "critical" | "high" | "medium" | "low";
  findingType: string;
  /** Pattern the body must match to prove it really is this file */
  contentSignal?: RegExp;
  /** Set when the genuine file is served as a web page */
  isHtml?: boolean;
}

const SENSITIVE_FILES: SensitiveFile[] = [
  // Environment & secrets
  {
    path: "/.env",
    description: "Environment file — may contain database credentials, API keys, and secrets.",
    severity: "critical",
    findingType: "env_exposed",
    contentSignal: /^\s*(?:export\s+)?[A-Za-z_][A-Za-z0-9_]*\s*=/m,
  },
  {
    path: "/.env.local",
    description: "Local environment file with application secrets.",
    severity: "critical",
    findingType: "env_exposed",
    contentSignal: /^\s*(?:export\s+)?[A-Za-z_][A-Za-z0-9_]*\s*=/m,
  },
  {
    path: "/.env.production",
    description: "Production environment file with application secrets.",
    severity: "critical",
    findingType: "env_exposed",
    contentSignal: /^\s*(?:export\s+)?[A-Za-z_][A-Za-z0-9_]*\s*=/m,
  },
  {
    path: "/.env.backup",
    description: "Backup environment file with application secrets.",
    severity: "critical",
    findingType: "env_exposed",
    contentSignal: /^\s*(?:export\s+)?[A-Za-z_][A-Za-z0-9_]*\s*=/m,
  },

  // Git / source control
  {
    path: "/.git/config",
    description: "Git configuration file — may reveal repository URLs and credentials.",
    severity: "high",
    findingType: "git_exposed",
    contentSignal: /^\s*\[core\]/m,
  },
  {
    path: "/.git/HEAD",
    description: "Git HEAD reference — confirms git repository is accessible.",
    severity: "high",
    findingType: "git_exposed",
    contentSignal: /^(?:ref:\s|[0-9a-f]{40}\s*$)/,
  },
  {
    path: "/.gitignore",
    description: "Git ignore file — reveals directory structure and technology stack.",
    severity: "low",
    findingType: "info_disclosure",
  },
  {
    path: "/.svn/entries",
    description: "SVN metadata — reveals repository information.",
    severity: "high",
    findingType: "svn_exposed",
    contentSignal: /^(?:\d+\s|<\?xml)/,
  },

  // PHP
  {
    path: "/phpinfo.php",
    description: "PHP info page — reveals server configuration, extensions, and file paths.",
    severity: "high",
    findingType: "phpinfo_exposed",
    contentSignal: /<title>[^<]*phpinfo\(\)|PHP Version/i,
    isHtml: true,
  },
  {
    path: "/info.php",
    description: "PHP info page — reveals server configuration.",
    severity: "high",
    findingType: "phpinfo_exposed",
    contentSignal: /<title>[^<]*phpinfo\(\)|PHP Version/i,
    isHtml: true,
  },
  {
    path: "/php.ini",
    description: "PHP configuration file — may reveal security settings and paths.",
    severity: "high",
    findingType: "php_config_exposed",
    contentSignal: /^\s*(?:\[PHP\]|[a-z_.]+\s*=)/m,
  },

  // Database files
  {
    path: "/backup.sql",
    description: "SQL database backup — may contain sensitive data.",
    severity: "critical",
    findingType: "db_backup_exposed",
    contentSignal: /\b(?:INSERT INTO|CREATE TABLE|DROP TABLE)\b/i,
  },
  {
    path: "/dump.sql",
    description: "SQL database dump — may contain all application data.",
    severity: "critical",
    findingType: "db_backup_exposed",
    contentSignal: /\b(?:INSERT INTO|CREATE TABLE|DROP TABLE)\b/i,
  },
  {
    path: "/database.sql",
    description: "SQL database export — may contain sensitive data.",
    severity: "critical",
    findingType: "db_backup_exposed",
    contentSignal: /\b(?:INSERT INTO|CREATE TABLE|DROP TABLE)\b/i,
  },
  {
    path: "/db.sqlite",
    description: "SQLite database file — contains application data.",
    severity: "critical",
    findingType: "db_backup_exposed",
    contentSignal: /^SQLite format 3/,
  },

  // Backup and archive files
  {
    path: "/backup.zip",
    description: "Site backup archive — may contain source code and credentials.",
    severity: "critical",
    findingType: "backup_exposed",
    contentSignal: /^PK\x03\x04/,
  },
  {
    path: "/backup.tar.gz",
    description: "Compressed archive — may contain source code and credentials.",
    severity: "critical",
    findingType: "backup_exposed",
    contentSignal: /^\x1f\x8b/,
  },
  {
    path: "/www.zip",
    description: "Web root archive — may contain source code and credentials.",
    severity: "critical",
    findingType: "backup_exposed",
    contentSignal: /^PK\x03\x04/,
  },

  // Configuration files
  {
    path: "/config.php",
    description: "PHP configuration file — may contain database credentials.",
    severity: "high",
    findingType: "config_exposed",
    contentSignal: /<\?php/,
  },
  {
    path: "/config.yml",
    description: "YAML configuration file — may contain application secrets.",
    severity: "high",
    findingType: "config_exposed",
    contentSignal: /^[\w.-]+\s*:/m,
  },
  {
    path: "/config.yaml",
    description: "YAML configuration file — may contain application secrets.",
    severity: "high",
    findingType: "config_exposed",
    contentSignal: /^[\w.-]+\s*:/m,
  },
  {
    path: "/config.json",
    description: "JSON configuration file — may contain API keys or credentials.",
    severity: "high",
    findingType: "config_exposed",
    contentSignal: /^\s*\{/,
  },
  {
    path: "/wp-config.php.bak",
    description: "WordPress config backup — may contain database credentials.",
    severity: "critical",
    findingType: "wpconfig_backup",
    contentSignal: /<\?php|DB_(?:NAME|PASSWORD)/,
  },
  {
    path: "/wp-config.bak",
    description: "WordPress config backup — may contain database credentials.",
    severity: "critical",
    findingType: "wpconfig_backup",
    contentSignal: /<\?php|DB_(?:NAME|PASSWORD)/,
  },

  // Log files
  {
    path: "/error.log",
    description: "Error log file — may reveal stack traces, paths, and application details.",
    severity: "medium",
    findingType: "log_exposed",
    contentSignal: /\b(?:error|warn(?:ing)?|notice|exception)\b/i,
  },
  {
    path: "/access.log",
    description: "Access log file — reveals user activity and internal paths.",
    severity: "medium",
    findingType: "log_exposed",
    contentSignal: /"(?:GET|POST|HEAD) \//,
  },
  {
    path: "/debug.log",
    description: "Debug log file — may contain sensitive debugging information.",
    severity: "medium",
    findingType: "log_exposed",
    contentSignal: /\b(?:debug|error|warn(?:ing)?|notice|exception)\b/i,
  },
  {
    path: "/storage/logs/laravel.log",
    description: "Laravel application log — may contain exception details and data.",
    severity: "medium",
    findingType: "log_exposed",
    contentSignal: /^\[\d{4}-\d{2}-\d{2}/m,
  },

  // Node.js / JavaScript
  {
    path: "/.npmrc",
    description: "NPM configuration — may contain registry tokens and credentials.",
    severity: "critical",
    findingType: "npmrc_exposed",
    contentSignal: /_auth|_password/i,
  },
  {
    path: "/package.json",
    description: "Node.js package manifest — reveals dependencies and scripts.",
    severity: "low",
    findingType: "info_disclosure",
    contentSignal: /"(?:dev)?dependencies"\s*:/i,
  },

  // DS_Store / OS files
  {
    path: "/.DS_Store",
    description: "macOS folder metadata — reveals directory structure.",
    severity: "low",
    findingType: "ds_store_exposed",
    contentSignal: /Bud1/,
  },
];

async function probeFile(
  baseUrl: string,
  file: SensitiveFile,
  catchAllBody: string | null
): Promise<Finding | null> {
  const url = `${baseUrl}${file.path}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { "User-Agent": SCANNER_USER_AGENT },
      redirect: "manual",
      signal: AbortSignal.timeout(6_000),
    });

    // Only flag 200 responses (not redirects to login pages, etc.)
    if (response.status !== 200) return null;

    const contentType = response.headers.get("content-type");
    const body = await readSnippet(response);

    // Many sites answer every address with a normal page, so prove it is this file
    if (!file.isHtml && looksLikeHtml(body, contentType)) return null;
    if (body.trim() === "" || body === catchAllBody) return null;
    if (file.contentSignal ? !file.contentSignal.test(body) : catchAllBody !== null) return null;

    // Confirmed exposure
    return {
      id: makeFindingId("file"),
      title: `Sensitive file exposed: ${file.path}`,
      severity: file.severity,
      category: CATEGORY,
      description: file.description,
      technical_detail: `HTTP 200 response received for ${url} (${contentType ?? "unknown content-type"}), and the contents match this type of file`,
      remediation: `Immediately restrict access to ${file.path}. For web servers: add deny rules in nginx/Apache config. For cloud storage: review bucket/blob permissions. Remove sensitive files from the web root entirely where possible.`,
      evidence: `GET ${url} → HTTP 200, contents match`,
      grc_control_codes: mapFindingToControls(file.findingType),
    };
  } catch {
    return null; // Network error or timeout — not a finding
  }
}

export async function checkFileExposure(url: string): Promise<Finding[]> {
  const findings: Finding[] = [];
  const catchAllBody = await getCatchAllBody(url);

  // Probe all sensitive files in parallel batches of 6
  const batchSize = 6;
  for (let i = 0; i < SENSITIVE_FILES.length; i += batchSize) {
    const batch = SENSITIVE_FILES.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map((file) => probeFile(url, file, catchAllBody))
    );
    for (const result of results) {
      if (result) findings.push(result);
    }
    // Brief pause between batches to avoid hammering the server
    if (i + batchSize < SENSITIVE_FILES.length) {
      await new Promise((r) => setTimeout(r, 150));
    }
  }

  if (findings.length === 0) {
    findings.push({
      id: makeFindingId("file"),
      title: "No sensitive files exposed",
      severity: "pass",
      category: CATEGORY,
      description:
        "None of the common configuration, backup or log files we looked for could be read by the public.",
      technical_detail: `${SENSITIVE_FILES.length} paths probed — none returned the file.`,
      remediation: "",
      evidence: `${SENSITIVE_FILES.length} paths checked: no sensitive files found`,
      grc_control_codes: [],
    });
  }

  return findings;
}

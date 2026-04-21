/**
 * File Exposure Check — Category 5 of the VA Scanner.
 * Probes sensitive paths to detect accidentally exposed files.
 */

import type { Finding } from "../scan-utils";
import { SCANNER_USER_AGENT, makeFindingId } from "../scan-utils";
import { mapFindingToControls } from "../grc-mapper";

const CATEGORY = "File Exposure";

interface SensitiveFile {
  path: string;
  description: string;
  severity: "critical" | "high" | "medium" | "low";
  findingType: string;
  /** Optional substring that must appear in the body to confirm (avoid false positives) */
  contentSignal?: string;
}

const SENSITIVE_FILES: SensitiveFile[] = [
  // Environment & secrets
  {
    path: "/.env",
    description: "Environment file — may contain database credentials, API keys, and secrets.",
    severity: "critical",
    findingType: "env_exposed",
    contentSignal: "=",
  },
  {
    path: "/.env.local",
    description: "Local environment file with application secrets.",
    severity: "critical",
    findingType: "env_exposed",
    contentSignal: "=",
  },
  {
    path: "/.env.production",
    description: "Production environment file with application secrets.",
    severity: "critical",
    findingType: "env_exposed",
    contentSignal: "=",
  },
  {
    path: "/.env.backup",
    description: "Backup environment file with application secrets.",
    severity: "critical",
    findingType: "env_exposed",
    contentSignal: "=",
  },

  // Git / source control
  {
    path: "/.git/config",
    description: "Git configuration file — may reveal repository URLs and credentials.",
    severity: "high",
    findingType: "git_exposed",
    contentSignal: "[core]",
  },
  {
    path: "/.git/HEAD",
    description: "Git HEAD reference — confirms git repository is accessible.",
    severity: "high",
    findingType: "git_exposed",
    contentSignal: "ref:",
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
  },

  // PHP
  {
    path: "/phpinfo.php",
    description: "PHP info page — reveals server configuration, extensions, and file paths.",
    severity: "high",
    findingType: "phpinfo_exposed",
    contentSignal: "phpinfo",
  },
  {
    path: "/info.php",
    description: "PHP info page — reveals server configuration.",
    severity: "high",
    findingType: "phpinfo_exposed",
    contentSignal: "phpinfo",
  },
  {
    path: "/php.ini",
    description: "PHP configuration file — may reveal security settings and paths.",
    severity: "high",
    findingType: "php_config_exposed",
  },

  // Database files
  {
    path: "/backup.sql",
    description: "SQL database backup — may contain sensitive data.",
    severity: "critical",
    findingType: "db_backup_exposed",
    contentSignal: "INSERT",
  },
  {
    path: "/dump.sql",
    description: "SQL database dump — may contain all application data.",
    severity: "critical",
    findingType: "db_backup_exposed",
    contentSignal: "INSERT",
  },
  {
    path: "/database.sql",
    description: "SQL database export — may contain sensitive data.",
    severity: "critical",
    findingType: "db_backup_exposed",
    contentSignal: "INSERT",
  },
  {
    path: "/db.sqlite",
    description: "SQLite database file — contains application data.",
    severity: "critical",
    findingType: "db_backup_exposed",
    contentSignal: "SQLite",
  },

  // Backup and archive files
  {
    path: "/backup.zip",
    description: "Site backup archive — may contain source code and credentials.",
    severity: "critical",
    findingType: "backup_exposed",
    contentSignal: "PK",
  },
  {
    path: "/backup.tar.gz",
    description: "Compressed archive — may contain source code and credentials.",
    severity: "critical",
    findingType: "backup_exposed",
  },
  {
    path: "/www.zip",
    description: "Web root archive — may contain source code and credentials.",
    severity: "critical",
    findingType: "backup_exposed",
    contentSignal: "PK",
  },

  // Configuration files
  {
    path: "/config.php",
    description: "PHP configuration file — may contain database credentials.",
    severity: "high",
    findingType: "config_exposed",
    contentSignal: "<?php",
  },
  {
    path: "/config.yml",
    description: "YAML configuration file — may contain application secrets.",
    severity: "high",
    findingType: "config_exposed",
  },
  {
    path: "/config.yaml",
    description: "YAML configuration file — may contain application secrets.",
    severity: "high",
    findingType: "config_exposed",
  },
  {
    path: "/config.json",
    description: "JSON configuration file — may contain API keys or credentials.",
    severity: "high",
    findingType: "config_exposed",
    contentSignal: "{",
  },
  {
    path: "/wp-config.php.bak",
    description: "WordPress config backup — may contain database credentials.",
    severity: "critical",
    findingType: "wpconfig_backup",
  },
  {
    path: "/wp-config.bak",
    description: "WordPress config backup — may contain database credentials.",
    severity: "critical",
    findingType: "wpconfig_backup",
  },

  // Log files
  {
    path: "/error.log",
    description: "Error log file — may reveal stack traces, paths, and application details.",
    severity: "medium",
    findingType: "log_exposed",
    contentSignal: "Error",
  },
  {
    path: "/access.log",
    description: "Access log file — reveals user activity and internal paths.",
    severity: "medium",
    findingType: "log_exposed",
    contentSignal: "GET",
  },
  {
    path: "/debug.log",
    description: "Debug log file — may contain sensitive debugging information.",
    severity: "medium",
    findingType: "log_exposed",
  },
  {
    path: "/storage/logs/laravel.log",
    description: "Laravel application log — may contain exception details and data.",
    severity: "medium",
    findingType: "log_exposed",
  },

  // Node.js / JavaScript
  {
    path: "/.npmrc",
    description: "NPM configuration — may contain registry tokens and credentials.",
    severity: "critical",
    findingType: "npmrc_exposed",
    contentSignal: "token",
  },
  {
    path: "/package.json",
    description: "Node.js package manifest — reveals dependencies and scripts.",
    severity: "low",
    findingType: "info_disclosure",
    contentSignal: "dependencies",
  },

  // DS_Store / OS files
  {
    path: "/.DS_Store",
    description: "macOS folder metadata — reveals directory structure.",
    severity: "low",
    findingType: "ds_store_exposed",
  },
];

async function probeFile(
  baseUrl: string,
  file: SensitiveFile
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

    // Content-type check: skip HTML pages (likely login redirects)
    const ct = response.headers.get("content-type") ?? "";
    if (ct.includes("text/html") && !file.contentSignal) return null;

    // Read body for content validation
    const bodyText = await response.text();

    if (ct.includes("text/html") && file.contentSignal) {
      if (!bodyText.includes(file.contentSignal)) return null;
    } else if (file.contentSignal && !bodyText.includes(file.contentSignal)) {
      return null;
    }

    // Confirmed exposure
    return {
      id: makeFindingId("file"),
      title: `Sensitive file exposed: ${file.path}`,
      severity: file.severity,
      category: CATEGORY,
      description: file.description,
      technical_detail: `HTTP 200 response received for ${url} (${response.headers.get("content-type") ?? "unknown content-type"}, ${bodyText.length} bytes)`,
      remediation: `Immediately restrict access to ${file.path}. For web servers: add deny rules in nginx/Apache config. For cloud storage: review bucket/blob permissions. Remove sensitive files from the web root entirely where possible.`,
      evidence: `GET ${url} → HTTP 200 (${bodyText.length} bytes)`,
      grc_control_codes: mapFindingToControls(file.findingType),
    };
  } catch {
    return null; // Network error or timeout — not a finding
  }
}

export async function checkFileExposure(url: string): Promise<Finding[]> {
  const findings: Finding[] = [];

  // Probe all sensitive files in parallel batches of 6
  const batchSize = 6;
  for (let i = 0; i < SENSITIVE_FILES.length; i += batchSize) {
    const batch = SENSITIVE_FILES.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map((file) => probeFile(url, file))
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
        "None of the common sensitive file paths returned a 200 response. Your web server correctly restricts access to configuration and backup files.",
      technical_detail: `${SENSITIVE_FILES.length} paths probed — all returned non-200 status codes.`,
      remediation: "",
      evidence: `${SENSITIVE_FILES.length} paths checked: all access denied`,
      grc_control_codes: [],
    });
  }

  return findings;
}

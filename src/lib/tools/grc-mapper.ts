/**
 * Maps VA scanner finding types to GRC control codes.
 * These mappings connect security findings to the compliance frameworks
 * tracked in the GRC platform (CIS Controls, Essential Eight, GDPR, NIST CSF, etc.)
 */

const vaToGrcMappings: Record<string, string[]> = {
  // Technology / CVE findings
  outdated_cms: ["CIS-06", "CI-22", "CE-PM-04", "E8-PA-01", "NIST-PR-06"],
  outdated_js_library: ["CIS-06", "CI-22", "CE-PM-04"],
  outdated_web_server: ["CIS-06", "CI-22", "CE-PM-05", "E8-PA-01", "E8-PO-01"],
  vulnerable_component: ["CIS-06", "CI-22", "CE-PM-04", "NIST-PR-06"],

  // Exposed files
  env_file_exposed: ["CIS-12", "CIS-14", "NIST-PR-06", "GDPR-16"],
  git_exposed: ["CIS-12", "CIS-14", "NIST-PR-06"],
  backup_exposed: ["CIS-10", "CIS-12", "GDPR-16"],
  phpinfo_exposed: ["CIS-12", "CIS-14", "CE-SC-01"],
  config_exposed: ["CIS-12", "CIS-14"],
  database_dump_exposed: ["CIS-10", "CIS-12", "GDPR-16", "NIST-PR-03"],

  // SSL / TLS
  cert_expired: ["CIS-09", "CI-15", "GDPR-16", "NIST-PR-03"],
  cert_expiring_soon: ["CIS-09", "CI-15", "NIST-PR-03"],
  weak_tls: ["CIS-09", "GDPR-16", "NIST-PR-03"],
  no_hsts: ["CIS-09", "NIST-PR-03"],
  no_https_redirect: ["CIS-09", "GDPR-16", "NIST-PR-03"],
  self_signed_cert: ["CIS-09", "NIST-PR-03"],
  mixed_content: ["CIS-09", "NIST-PR-03"],

  // Security headers
  missing_csp: ["CIS-12", "NIST-PR-06"],
  missing_xfo: ["CIS-12"],
  missing_xcto: ["CIS-12"],
  missing_hsts: ["CIS-09", "NIST-PR-03"],
  server_version_leak: ["CIS-14", "CE-SC-01"],
  xpoweredby_leak: ["CIS-14", "CE-SC-01"],

  // CORS
  cors_reflected_origin: ["CIS-12", "GDPR-16", "NIST-PR-06"],
  cors_null_origin: ["CIS-12", "NIST-PR-06"],
  cors_wildcard_with_credentials: ["CIS-12", "GDPR-16", "NIST-PR-06"],

  // Cookies
  session_no_httponly: ["CIS-12", "NIST-PR-06"],
  session_no_secure: ["CIS-12", "NIST-PR-06"],
  session_no_samesite: ["CIS-12"],

  // Ports
  rdp_exposed: ["CIS-02", "CI-17", "CI-18", "CE-FW-03", "NIST-PR-01"],
  database_port_exposed: ["CIS-02", "CI-17", "CI-19", "CE-FW-03", "NIST-PR-01"],
  telnet_exposed: ["CIS-02", "CI-17", "CE-FW-03"],
  ftp_exposed: ["CIS-02", "CI-17", "CE-FW-03"],
  smb_exposed: ["CIS-02", "CI-17", "CE-FW-03", "NIST-PR-01"],
  vnc_exposed: ["CIS-02", "CI-17", "CI-18", "CE-FW-03"],
  nosql_exposed: ["CIS-02", "CI-17", "CE-FW-03", "NIST-PR-01"],

  // Information disclosure
  debug_mode_enabled: ["CIS-12", "CIS-14", "NIST-PR-06"],
  directory_listing: ["CIS-12", "CIS-14", "CE-SC-01"],
  stack_trace_exposed: ["CIS-12", "CIS-14", "NIST-PR-06"],
  html_comment_sensitive: ["CIS-12", "CIS-14"],
  source_map_exposed: ["CIS-12", "CIS-14"],

  // DNS
  no_dmarc: ["CIS-31", "CI-15"],
  weak_spf: ["CIS-31", "CI-15"],
  no_spf: ["CIS-31", "CI-15"],
  no_dkim: ["CIS-31"],
  no_dnssec: ["CIS-09"],
  no_caa: ["CIS-09"],
  dangling_cname: ["CIS-09", "CIS-14"],
};

/**
 * Returns GRC control codes that relate to the given finding type.
 */
export function mapFindingToControls(findingType: string): string[] {
  return vaToGrcMappings[findingType] ?? [];
}

/**
 * Returns all unique GRC control codes referenced across all finding types.
 */
export function getAllGrcControlCodes(): string[] {
  const all = new Set<string>();
  for (const codes of Object.values(vaToGrcMappings)) {
    for (const code of codes) all.add(code);
  }
  return [...all].sort();
}

/**
 * Port Scanner — Category 8 of the VA Scanner.
 * TCP connect scan for commonly targeted ports using Node.js net module.
 * Batched with delays to avoid triggering IDS/WAF.
 */

import * as net from "net";
import type { Finding } from "../scan-utils";
import { makeFindingId } from "../scan-utils";
import { mapFindingToControls } from "../grc-mapper";

const CATEGORY = "Open Ports";

interface PortDefinition {
  port: number;
  service: string;
  description: string;
  riskNote: string;
  severity: "critical" | "high" | "medium" | "low" | "info";
  findingType: string;
}

const PORTS: PortDefinition[] = [
  // ── Critical / always risky if exposed ────────────────────────────────
  { port: 3389, service: "RDP", description: "Remote Desktop Protocol", riskNote: "Directly exposes Windows desktop to brute-force and ransomware attacks.", severity: "critical", findingType: "rdp_exposed" },
  { port: 445, service: "SMB", description: "Windows File Sharing (SMB)", riskNote: "Historically targeted by EternalBlue/WannaCry ransomware.", severity: "critical", findingType: "smb_exposed" },
  { port: 135, service: "MSRPC", description: "Microsoft RPC", riskNote: "Exposes Windows RPC endpoint mapper, targeted by many exploits.", severity: "critical", findingType: "msrpc_exposed" },
  { port: 5900, service: "VNC", description: "Virtual Network Computing", riskNote: "Remote desktop access; often has weak authentication.", severity: "critical", findingType: "vnc_exposed" },

  // ── High risk ─────────────────────────────────────────────────────────
  { port: 22, service: "SSH", description: "Secure Shell", riskNote: "Should not be exposed on public IPs unless necessary; restrict to specific IPs via firewall.", severity: "high", findingType: "ssh_exposed" },
  { port: 21, service: "FTP", description: "File Transfer Protocol", riskNote: "Transmits credentials in cleartext. Replace with SFTP or FTPS.", severity: "high", findingType: "ftp_exposed" },
  { port: 23, service: "Telnet", description: "Telnet remote access", riskNote: "Unencrypted protocol; transmits everything including credentials in plaintext.", severity: "critical", findingType: "telnet_exposed" },
  { port: 3306, service: "MySQL", description: "MySQL database", riskNote: "Database should not be exposed to the internet.", severity: "critical", findingType: "db_port_exposed" },
  { port: 5432, service: "PostgreSQL", description: "PostgreSQL database", riskNote: "Database should not be exposed to the internet.", severity: "critical", findingType: "db_port_exposed" },
  { port: 27017, service: "MongoDB", description: "MongoDB database", riskNote: "MongoDB with default config has no authentication. Often victim of ransom attacks.", severity: "critical", findingType: "db_port_exposed" },
  { port: 6379, service: "Redis", description: "Redis data store", riskNote: "Redis by default has no authentication. Often abused for code execution.", severity: "critical", findingType: "db_port_exposed" },
  { port: 11211, service: "Memcached", description: "Memcached", riskNote: "No authentication by default; can be abused for DDoS amplification.", severity: "high", findingType: "memcached_exposed" },
  { port: 9200, service: "Elasticsearch", description: "Elasticsearch HTTP API", riskNote: "Elasticsearch with default config has no authentication.", severity: "critical", findingType: "elasticsearch_exposed" },

  // ── Medium risk ───────────────────────────────────────────────────────
  { port: 25, service: "SMTP", description: "Email server (SMTP)", riskNote: "Open SMTP relays can be used for spam. Verify this is intentional.", severity: "medium", findingType: "smtp_exposed" },
  { port: 110, service: "POP3", description: "Email retrieval (POP3)", riskNote: "Unencrypted POP3 exposes email credentials.", severity: "medium", findingType: "pop3_exposed" },
  { port: 143, service: "IMAP", description: "Email retrieval (IMAP)", riskNote: "Unencrypted IMAP exposes email credentials.", severity: "medium", findingType: "imap_exposed" },
  { port: 8080, service: "HTTP-Alt", description: "Alternate HTTP port", riskNote: "Alternative web server port; may expose admin interfaces or staging environments.", severity: "medium", findingType: "http_alt_exposed" },
  { port: 8443, service: "HTTPS-Alt", description: "Alternate HTTPS port", riskNote: "Alternative HTTPS port; may expose admin interfaces.", severity: "low", findingType: "info_disclosure" },
  { port: 8888, service: "HTTP-Dev", description: "Common development HTTP port", riskNote: "Jupyter Notebook or development server may be exposed.", severity: "high", findingType: "dev_port_exposed" },
  { port: 9090, service: "HTTP-Alt2", description: "Alternative web port", riskNote: "May expose monitoring tools (Prometheus) or admin panels.", severity: "medium", findingType: "admin_port_exposed" },
  { port: 2375, service: "Docker", description: "Docker daemon (unencrypted)", riskNote: "Unprotected Docker API allows full host compromise.", severity: "critical", findingType: "docker_exposed" },
  { port: 2376, service: "Docker-TLS", description: "Docker daemon (TLS)", riskNote: "Docker API with TLS; verify authentication is required.", severity: "medium", findingType: "docker_exposed" },
  { port: 4243, service: "Docker-Alt", description: "Docker alternative port", riskNote: "Alternative Docker API port; check authentication.", severity: "high", findingType: "docker_exposed" },

  // ── Lower risk / informational ────────────────────────────────────────
  { port: 80, service: "HTTP", description: "Standard web (HTTP)", riskNote: "HTTP is expected; ensure HTTPS redirect is configured.", severity: "info", findingType: "info_disclosure" },
  { port: 443, service: "HTTPS", description: "Standard web (HTTPS)", riskNote: "HTTPS is expected and correct.", severity: "info", findingType: "info_disclosure" },
  { port: 53, service: "DNS", description: "DNS server", riskNote: "Public DNS servers can be abused for amplification attacks; restrict recursive queries.", severity: "medium", findingType: "dns_exposed" },
  { port: 123, service: "NTP", description: "Network Time Protocol", riskNote: "NTP can be abused for DDoS amplification attacks.", severity: "low", findingType: "ntp_exposed" },
  { port: 161, service: "SNMP", description: "SNMP management", riskNote: "SNMP v1/v2c uses community strings as passwords, often 'public'. Leaks device info.", severity: "high", findingType: "snmp_exposed" },
  { port: 8983, service: "Solr", description: "Apache Solr", riskNote: "Solr admin interface may be exposed without authentication.", severity: "high", findingType: "solr_exposed" },
  { port: 5601, service: "Kibana", description: "Kibana dashboard", riskNote: "Kibana without authentication exposes all Elasticsearch data.", severity: "critical", findingType: "kibana_exposed" },
  { port: 4848, service: "GlassFish", description: "GlassFish admin console", riskNote: "Java EE admin console may have default credentials.", severity: "high", findingType: "admin_port_exposed" },
];

// ── TCP connect probe ───────────────────────────────────────────────────────

function probePort(host: string, port: number, timeoutMs = 3_000): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let done = false;

    const cleanup = (result: boolean) => {
      if (done) return;
      done = true;
      socket.destroy();
      resolve(result);
    };

    socket.setTimeout(timeoutMs);
    socket.connect(port, host, () => cleanup(true));
    socket.on("error", () => cleanup(false));
    socket.on("timeout", () => cleanup(false));
  });
}

// ── Main export ─────────────────────────────────────────────────────────────

export async function checkOpenPorts(hostname: string): Promise<Finding[]> {
  const findings: Finding[] = [];
  const openPorts: PortDefinition[] = [];

  // Scan in batches of 5 with 100ms delay between batches
  const BATCH_SIZE = 5;
  const BATCH_DELAY_MS = 100;

  for (let i = 0; i < PORTS.length; i += BATCH_SIZE) {
    const batch = PORTS.slice(i, i + BATCH_SIZE);
    const results = await Promise.all(
      batch.map(async (portDef) => {
        const isOpen = await probePort(hostname, portDef.port);
        return { portDef, isOpen };
      })
    );

    for (const { portDef, isOpen } of results) {
      if (isOpen) {
        openPorts.push(portDef);
      }
    }

    if (i + BATCH_SIZE < PORTS.length) {
      await new Promise((r) => setTimeout(r, BATCH_DELAY_MS));
    }
  }

  // Generate findings for open ports
  for (const port of openPorts) {
    if (port.severity === "info") continue; // Skip 80/443 findings — expected

    findings.push({
      id: makeFindingId("port"),
      title: `Port ${port.port} (${port.service}) is publicly accessible`,
      severity: port.severity,
      category: CATEGORY,
      description: `Port ${port.port} (${port.description}) is open and reachable from the internet. ${port.riskNote}`,
      technical_detail: `TCP connect to ${hostname}:${port.port} succeeded`,
      remediation: `Restrict access to port ${port.port} using a firewall (e.g., AWS Security Groups, iptables, UFW). If this service is required, limit access to specific trusted IP addresses only. For services like databases (MySQL, PostgreSQL, MongoDB, Redis), they should never be directly accessible from the internet.`,
      evidence: `TCP connect to ${hostname}:${port.port} — connection accepted`,
      grc_control_codes: mapFindingToControls(port.findingType),
    });
  }

  // Pass finding if no risky ports found
  const riskyOpen = openPorts.filter((p) => p.severity !== "info");
  if (riskyOpen.length === 0) {
    findings.push({
      id: makeFindingId("port"),
      title: "No unexpected open ports detected",
      severity: "pass",
      category: CATEGORY,
      description:
        "No high-risk ports were found open to the public internet. Standard web ports (80, 443) behaved as expected.",
      technical_detail: `${PORTS.length} ports probed. Open: ${openPorts.map((p) => p.port).join(", ") || "80, 443 only"}`,
      remediation: "",
      evidence: `${PORTS.length} ports checked — no unexpected services exposed`,
      grc_control_codes: [],
    });
  }

  return findings;
}

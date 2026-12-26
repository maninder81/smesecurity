/**
 * Server-only helpers shared by the scanners: is the target there at all,
 * does it redirect to HTTPS, what does its certificate look like, and what
 * does it send back for a page that cannot exist.
 */

import * as dns from "dns/promises";
import * as http from "http";
import * as https from "https";
import * as tls from "tls";
import { SCANNER_USER_AGENT } from "./scan-utils";

/** The target could not be scanned. The message is written for visitors. */
export class ScanTargetError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ScanTargetError";
  }
}

function errorCode(err: unknown): string | undefined {
  const e = err as { code?: string; cause?: { code?: string } } | null;
  return e?.cause?.code ?? e?.code;
}

// ── DNS ──────────────────────────────────────────────────────────────────────

/** True only when DNS says the name does not exist. Lookup failures are not proof. */
async function isMissingDomain(domain: string): Promise<boolean> {
  try {
    await dns.resolveSoa(domain);
    return false;
  } catch (err) {
    return errorCode(err) === "ENOTFOUND";
  }
}

export async function assertDomainExists(domain: string): Promise<void> {
  if (await isMissingDomain(domain)) {
    throw new ScanTargetError(
      `We couldn't find ${domain}. Check the spelling and try again.`
    );
  }
}

/** TXT records with multi-part values joined. Null means the lookup itself failed. */
export async function lookupTxt(name: string): Promise<string[] | null> {
  try {
    return (await dns.resolveTxt(name)).map((parts) => parts.join(""));
  } catch (err) {
    const code = errorCode(err);
    return code === "ENODATA" || code === "ENOTFOUND" ? [] : null;
  }
}

export type DnssecStatus = "enabled" | "disabled" | "broken" | "unknown";

/**
 * Node cannot query DNSSEC records, so ask a validating resolver whether its
 * answer for the domain was authenticated (the AD flag).
 */
export async function checkDnssecStatus(domain: string): Promise<DnssecStatus> {
  const name = encodeURIComponent(domain);
  const resolvers = [
    `https://cloudflare-dns.com/dns-query?name=${name}&type=SOA`,
    `https://dns.google/resolve?name=${name}&type=SOA`,
  ];

  for (const url of resolvers) {
    try {
      const response = await fetch(url, {
        headers: { Accept: "application/dns-json" },
        signal: AbortSignal.timeout(5_000),
      });
      if (!response.ok) continue;
      const data = (await response.json()) as { Status: number; AD?: boolean };
      if (data.Status === 0) return data.AD ? "enabled" : "disabled";
      if (data.Status !== 2) return "unknown";

      // SERVFAIL: if it resolves with validation switched off, the signatures are bad
      const unchecked = await fetch(`${url}&cd=1`, {
        headers: { Accept: "application/dns-json" },
        signal: AbortSignal.timeout(5_000),
      });
      const retry = (await unchecked.json()) as { Status: number };
      return retry.Status === 0 ? "broken" : "unknown";
    } catch {
      // Try the next resolver
    }
  }
  return "unknown";
}

// ── Reachability ─────────────────────────────────────────────────────────────

const CERT_ERROR = /CERT|SELF_SIGNED|UNABLE_TO_(VERIFY|GET)|ALTNAME/;

/** Fetch a page, throwing a visitor-friendly error if there is no site to scan. */
export async function assertSiteReachable(url: string): Promise<void> {
  const { hostname } = new URL(url);

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { "User-Agent": SCANNER_USER_AGENT },
      signal: AbortSignal.timeout(10_000),
    });
  } catch (err) {
    const code = errorCode(err) ?? "";
    if (code === "ENOTFOUND") {
      throw new ScanTargetError(
        `We couldn't find a website at ${hostname}. Check the spelling and try again.`
      );
    }
    if (CERT_ERROR.test(code)) return; // It is up; the certificate is a finding
    if (await answersHttp(hostname)) return; // HTTP only; also a finding
    throw new ScanTargetError(
      `We couldn't connect to ${hostname}, so there is nothing to grade. The site may be down or blocking our scanner.`
    );
  }

  await response.body?.cancel();
  const challenged =
    response.headers.get("cf-mitigated") ?? response.headers.get("x-vercel-mitigated");
  if (challenged) {
    throw new ScanTargetError(
      `${hostname} is blocking automated checks, so we can't grade it fairly. Allow our scanner in your firewall or bot protection, then try again.`
    );
  }
}

/** Use the bare domain, or its www address when only that one exists. */
export async function resolveScanHost(domain: string): Promise<string> {
  for (const host of [domain, `www.${domain}`]) {
    try {
      await dns.lookup(host);
      return host;
    } catch (err) {
      const code = errorCode(err);
      if (code !== "ENOTFOUND" && code !== "ENODATA") return host;
    }
  }
  throw new ScanTargetError(
    `We couldn't find a website at ${domain}. Check the spelling and try again.`
  );
}

// ── HTTP → HTTPS ─────────────────────────────────────────────────────────────

/** "closed" means nothing answers on port 80, so there is no insecure version. */
export type HttpsRedirect = "redirects" | "none" | "closed";

function httpHead(url: string): Promise<{ status: number; location: string } | null> {
  return new Promise((resolve) => {
    const req = http.get(
      url,
      { timeout: 5_000, headers: { "User-Agent": SCANNER_USER_AGENT } },
      (res) => {
        resolve({ status: res.statusCode ?? 0, location: res.headers.location ?? "" });
        res.destroy();
      }
    );
    req.on("error", () => resolve(null));
    req.on("timeout", () => {
      req.destroy();
      resolve(null);
    });
  });
}

async function answersHttp(hostname: string): Promise<boolean> {
  return (await httpHead(`http://${hostname}/`)) !== null;
}

export async function checkHttpsRedirect(hostname: string): Promise<HttpsRedirect> {
  let url = `http://${hostname}/`;
  // Sites may hop between http:// addresses (for example to www) before https://
  for (let hop = 0; hop < 4; hop++) {
    const res = await httpHead(url);
    if (!res) return hop === 0 ? "closed" : "none";
    if (![301, 302, 303, 307, 308].includes(res.status) || !res.location) return "none";
    try {
      url = new URL(res.location, url).toString();
    } catch {
      return "none";
    }
    if (url.startsWith("https://")) return "redirects";
  }
  return "none";
}

// ── TLS certificate ──────────────────────────────────────────────────────────

export interface TlsInspection {
  cert: tls.DetailedPeerCertificate | null;
  /** Why a browser-like client would reject it, or null if trusted */
  trustError: string | null;
  selfSigned: boolean;
  /** Connection error when no certificate could be read */
  error?: string;
}

export function inspectTls(hostname: string, port = 443): Promise<TlsInspection> {
  return new Promise((resolve) => {
    const fail = (error: string) =>
      resolve({ cert: null, trustError: null, selfSigned: false, error });

    const socket = tls.connect(
      { host: hostname, port, servername: hostname, rejectUnauthorized: false, timeout: 8_000 },
      () => {
        const cert = socket.getPeerCertificate(true);
        const reason = socket.authorizationError as unknown;
        socket.destroy();
        if (!cert?.raw) return fail("No certificate returned");
        const trustError = !reason
          ? null
          : typeof reason === "string"
            ? reason
            : ((reason as { code?: string }).code ?? String(reason));
        resolve({
          cert,
          trustError,
          selfSigned: trustError === "DEPTH_ZERO_SELF_SIGNED_CERT",
        });
      }
    );
    socket.on("error", (err) => fail(err.message));
    socket.on("timeout", () => {
      socket.destroy();
      fail("Connection timed out");
    });
  });
}

/** Plain-English reason for a trust failure not already covered by expiry or self-signing. */
export function describeTrustError(code: string): string {
  if (code === "ERR_TLS_CERT_ALTNAME_INVALID") {
    return "The certificate was issued for a different website address.";
  }
  if (code.startsWith("UNABLE_TO_")) {
    return "The server isn't sending its full certificate chain, so some browsers and apps can't verify it.";
  }
  return "The certificate isn't issued by an authority that browsers trust.";
}

/** Renewal thresholds that also suit short-lived certificates. */
export function renewalThresholds(validFrom: Date, validTo: Date) {
  const third = (validTo.getTime() - validFrom.getTime()) / 86_400_000 / 3;
  return { urgentDays: Math.min(14, third), soonDays: Math.min(30, third) };
}

// ── Page helpers ─────────────────────────────────────────────────────────────

/** Response headers even when the certificate is invalid. */
export function fetchHeadersInsecure(url: string, hops = 3): Promise<Headers> {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      { rejectUnauthorized: false, timeout: 8_000, headers: { "User-Agent": SCANNER_USER_AGENT } },
      (res) => {
        res.destroy();
        const { location } = res.headers;
        if (location && hops > 0 && (res.statusCode ?? 0) >= 300 && (res.statusCode ?? 0) < 400) {
          const next = new URL(location, url);
          if (next.protocol === "https:") {
            return resolve(fetchHeadersInsecure(next.toString(), hops - 1));
          }
        }
        const headers = new Headers();
        for (const [key, value] of Object.entries(res.headers)) {
          if (value !== undefined) headers.set(key, Array.isArray(value) ? value.join(", ") : value);
        }
        resolve(headers);
      }
    );
    req.on("error", reject);
    req.on("timeout", () => req.destroy(new Error("Connection timed out")));
  });
}

/** Read the start of a body, so large files don't time out. Bytes map 1:1 to characters. */
export async function readSnippet(response: Response, maxBytes = 65_536): Promise<string> {
  const reader = response.body?.getReader();
  if (!reader) return "";
  const chunks: Buffer[] = [];
  let size = 0;
  while (size < maxBytes) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(Buffer.from(value));
    size += value.length;
  }
  await reader.cancel().catch(() => {});
  return Buffer.concat(chunks).subarray(0, maxBytes).toString("latin1");
}

export function looksLikeHtml(body: string, contentType: string | null): boolean {
  return (
    /text\/html|application\/xhtml/i.test(contentType ?? "") ||
    /^\s*(?:<!--[\s\S]*?-->\s*)*<(?:!doctype html|html|head|body)\b/i.test(body)
  );
}

/**
 * Many sites answer every address with the same 200 page. Returns that page's
 * body, or null when missing pages are reported properly.
 */
export async function getCatchAllBody(baseUrl: string): Promise<string | null> {
  try {
    const response = await fetch(`${baseUrl}/smesecurity-missing-${Date.now()}`, {
      headers: { "User-Agent": SCANNER_USER_AGENT },
      redirect: "manual",
      signal: AbortSignal.timeout(6_000),
    });
    const body = await readSnippet(response);
    return response.status === 200 ? body : null;
  } catch {
    return null;
  }
}

/**
 * crt.sh client — fetches SSL certificate transparency logs to discover subdomains.
 */

import * as dns from "dns/promises";

export interface Subdomain {
  name: string;
  resolves: boolean;
  ip?: string;
}

/** Null means the lookup failed, which is different from finding none. */
export async function fetchSubdomains(domain: string): Promise<Subdomain[] | null> {
  try {
    const response = await fetch(
      `https://crt.sh/?q=%.${encodeURIComponent(domain)}&output=json`,
      {
        headers: { "User-Agent": "SMESecurity-Scanner/1.0" },
        signal: AbortSignal.timeout(25_000 /* crt.sh is often slow */),
      }
    );

    if (!response.ok) return null;

    const data: Array<{ name_value: string }> = await response.json();

    // Deduplicate and filter
    const unique = new Set<string>();
    for (const entry of data) {
      const names = entry.name_value.split("\n");
      for (const name of names) {
        const clean = name.trim().toLowerCase().replace(/^\*\./, "");
        if (clean && clean.endsWith(`.${domain}`) && !clean.includes("*")) {
          unique.add(clean);
        }
      }
    }

    const subdomains = Array.from(unique).slice(0, 50); // Limit to 50

    // Check which ones resolve (in parallel batches)
    const BATCH = 10;
    const results: Subdomain[] = [];

    for (let i = 0; i < subdomains.length; i += BATCH) {
      const batch = subdomains.slice(i, i + BATCH);
      const resolved = await Promise.all(
        batch.map(async (name) => {
          try {
            const addrs = await dns.resolve4(name);
            return { name, resolves: true, ip: addrs[0] };
          } catch {
            return { name, resolves: false };
          }
        })
      );
      results.push(...resolved);
    }

    return results;
  } catch {
    return null;
  }
}

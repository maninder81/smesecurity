import type { Organisation } from "../types";

export interface MergeField {
  key: string;
  label: string;
  placeholder: string;
}

export const MERGE_FIELDS: MergeField[] = [
  { key: "org_name", label: "Organisation Name", placeholder: "[Organisation Name]" },
  { key: "industry", label: "Industry", placeholder: "[Industry]" },
  { key: "country", label: "Country", placeholder: "[Country]" },
  { key: "employee_count", label: "Employee Count", placeholder: "[Employee Count]" },
  { key: "domain", label: "Primary Domain", placeholder: "[Domain]" },
  { key: "date", label: "Current Date", placeholder: "[Date]" },
  { key: "year", label: "Current Year", placeholder: "[Year]" },
];

export function getAvailableMergeFields(): MergeField[] {
  return MERGE_FIELDS;
}

/**
 * Replace {{field_name}} placeholders with actual org data.
 */
export function resolveMergeFields(
  content: string,
  org: Organisation | null
): string {
  if (!org) return content;

  const industryLabel = org.industry
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const replacements: Record<string, string> = {
    org_name: org.name,
    industry: industryLabel,
    country: org.country,
    employee_count: org.employee_count,
    domain: org.primary_domain ?? "example.com",
    date: new Date().toLocaleDateString(),
    year: new Date().getFullYear().toString(),
  };

  return content.replace(/\{\{(\w+)\}\}/g, (match, key: string) => {
    return replacements[key] ?? match;
  });
}

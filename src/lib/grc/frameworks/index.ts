import type { FrameworkDefinition, ControlDefinition } from "../types";

// Lazy imports — these files are large, so we import them at module level
// but they are tree-shaken if not used
import {
  CIS_CONTROLS_LITE_FRAMEWORK,
  CIS_CONTROLS_LITE_CONTROLS,
} from "./cis-v8-lite";
import {
  ESSENTIAL_EIGHT_FRAMEWORK,
  ESSENTIAL_EIGHT_CONTROLS,
} from "./essential-eight";
import {
  CYBER_INSURANCE_FRAMEWORK,
  CYBER_INSURANCE_CONTROLS,
} from "./cyber-insurance";
import {
  UK_CYBER_ESSENTIALS_FRAMEWORK,
  UK_CYBER_ESSENTIALS_CONTROLS,
} from "./uk-cyber-essentials";
import {
  NIST_CSF_LITE_FRAMEWORK,
  NIST_CSF_LITE_CONTROLS,
} from "./nist-csf-lite";
import {
  GDPR_LITE_FRAMEWORK,
  GDPR_LITE_CONTROLS,
} from "./gdpr-lite";
import {
  HIPAA_LITE_FRAMEWORK,
  HIPAA_LITE_CONTROLS,
} from "./hipaa-lite";
import {
  PIPEDA_LITE_FRAMEWORK,
  PIPEDA_LITE_CONTROLS,
} from "./pipeda-lite";
import {
  SOC2_LITE_FRAMEWORK,
  SOC2_LITE_CONTROLS,
} from "./soc2-lite";
import {
  ISO27001_LITE_FRAMEWORK,
  ISO27001_LITE_CONTROLS,
} from "./iso27001-lite";
import {
  AU_PRIVACY_ACT_FRAMEWORK,
  AU_PRIVACY_ACT_CONTROLS,
} from "./au-privacy-act";
import {
  INDIA_DPDP_FRAMEWORK,
  INDIA_DPDP_CONTROLS,
} from "./india-dpdp";
import {
  SG_PDPA_FRAMEWORK,
  SG_PDPA_CONTROLS,
} from "./sg-pdpa";

// ── All Frameworks ─────────────────────────────────────────────────

export const ALL_FRAMEWORKS: FrameworkDefinition[] = [
  CIS_CONTROLS_LITE_FRAMEWORK,
  ESSENTIAL_EIGHT_FRAMEWORK,
  CYBER_INSURANCE_FRAMEWORK,
  UK_CYBER_ESSENTIALS_FRAMEWORK,
  NIST_CSF_LITE_FRAMEWORK,
  GDPR_LITE_FRAMEWORK,
  HIPAA_LITE_FRAMEWORK,
  PIPEDA_LITE_FRAMEWORK,
  SOC2_LITE_FRAMEWORK,
  ISO27001_LITE_FRAMEWORK,
  AU_PRIVACY_ACT_FRAMEWORK,
  INDIA_DPDP_FRAMEWORK,
  SG_PDPA_FRAMEWORK,
].sort((a, b) => a.sort_order - b.sort_order);

// ── All Controls ───────────────────────────────────────────────────

export const ALL_CONTROLS: ControlDefinition[] = [
  ...CIS_CONTROLS_LITE_CONTROLS,
  ...ESSENTIAL_EIGHT_CONTROLS,
  ...CYBER_INSURANCE_CONTROLS,
  ...UK_CYBER_ESSENTIALS_CONTROLS,
  ...NIST_CSF_LITE_CONTROLS,
  ...GDPR_LITE_CONTROLS,
  ...HIPAA_LITE_CONTROLS,
  ...PIPEDA_LITE_CONTROLS,
  ...SOC2_LITE_CONTROLS,
  ...ISO27001_LITE_CONTROLS,
  ...AU_PRIVACY_ACT_CONTROLS,
  ...INDIA_DPDP_CONTROLS,
  ...SG_PDPA_CONTROLS,
];

// ── Lookup Functions ───────────────────────────────────────────────

export function getFramework(slug: string): FrameworkDefinition | undefined {
  return ALL_FRAMEWORKS.find((f) => f.slug === slug);
}

export function getControlsForFramework(
  frameworkSlug: string
): ControlDefinition[] {
  return ALL_CONTROLS.filter((c) => c.framework_slug === frameworkSlug).sort(
    (a, b) => a.sort_order - b.sort_order
  );
}

export function getControlDefinition(id: string): ControlDefinition | undefined {
  return ALL_CONTROLS.find((c) => c.id === id);
}

export function getFrameworkCategories(frameworkSlug: string): string[] {
  const controls = getControlsForFramework(frameworkSlug);
  const seen = new Set<string>();
  const categories: string[] = [];

  for (const c of controls) {
    if (!seen.has(c.category)) {
      seen.add(c.category);
      categories.push(c.category);
    }
  }

  return categories;
}

export function getControlsByCategory(
  frameworkSlug: string
): Record<string, ControlDefinition[]> {
  const controls = getControlsForFramework(frameworkSlug);
  const result: Record<string, ControlDefinition[]> = {};

  for (const c of controls) {
    if (!result[c.category]) {
      result[c.category] = [];
    }
    result[c.category].push(c);
  }

  return result;
}

// Re-export individual frameworks
export {
  CIS_CONTROLS_LITE_FRAMEWORK,
  CIS_CONTROLS_LITE_CONTROLS,
} from "./cis-v8-lite";
export {
  ESSENTIAL_EIGHT_FRAMEWORK,
  ESSENTIAL_EIGHT_CONTROLS,
} from "./essential-eight";
export {
  CYBER_INSURANCE_FRAMEWORK,
  CYBER_INSURANCE_CONTROLS,
} from "./cyber-insurance";
export {
  UK_CYBER_ESSENTIALS_FRAMEWORK,
  UK_CYBER_ESSENTIALS_CONTROLS,
} from "./uk-cyber-essentials";
export {
  NIST_CSF_LITE_FRAMEWORK,
  NIST_CSF_LITE_CONTROLS,
} from "./nist-csf-lite";
export {
  GDPR_LITE_FRAMEWORK,
  GDPR_LITE_CONTROLS,
} from "./gdpr-lite";
export {
  HIPAA_LITE_FRAMEWORK,
  HIPAA_LITE_CONTROLS,
} from "./hipaa-lite";
export {
  PIPEDA_LITE_FRAMEWORK,
  PIPEDA_LITE_CONTROLS,
} from "./pipeda-lite";
export {
  SOC2_LITE_FRAMEWORK,
  SOC2_LITE_CONTROLS,
} from "./soc2-lite";
export {
  ISO27001_LITE_FRAMEWORK,
  ISO27001_LITE_CONTROLS,
} from "./iso27001-lite";
export {
  AU_PRIVACY_ACT_FRAMEWORK,
  AU_PRIVACY_ACT_CONTROLS,
} from "./au-privacy-act";
export {
  INDIA_DPDP_FRAMEWORK,
  INDIA_DPDP_CONTROLS,
} from "./india-dpdp";
export {
  SG_PDPA_FRAMEWORK,
  SG_PDPA_CONTROLS,
} from "./sg-pdpa";

"use client";

import { useGrcAuth } from "./auth-context";
import type { PlanTier } from "./types";

const PLAN_RANK: Record<PlanTier, number> = {
  free: 0,
  starter: 1,
  professional: 2,
};

export function usePlan() {
  const { org } = useGrcAuth();
  const plan: PlanTier = org?.plan ?? "free";

  function canAccess(required: PlanTier): boolean {
    return PLAN_RANK[plan] >= PLAN_RANK[required];
  }

  return { plan, canAccess };
}

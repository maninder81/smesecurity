"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Organisation, TeamMember, GrcUser, GrcAuthState } from "./types";
import { isDemo } from "./data-provider";
import {
  getDemoUser,
  getOrg,
  hasCompletedOnboarding,
} from "./demo-store";

const defaultState: GrcAuthState = {
  user: null,
  org: null,
  membership: null,
  isDemo: true,
  isLoading: true,
  hasCompletedOnboarding: false,
};

const GrcAuthContext = createContext<GrcAuthState>(defaultState);

export function GrcAuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GrcAuthState>(defaultState);

  useEffect(() => {
    async function init() {
      if (isDemo()) {
        // Demo mode: use mock user and localStorage org
        const user = getDemoUser();
        const org = getOrg();
        const onboarded = hasCompletedOnboarding();

        setState({
          user,
          org,
          membership: org
            ? {
                id: "demo-member-001",
                org_id: org.id,
                user_id: user.id,
                role: "owner",
                name: user.name,
                email: user.email,
                invited_at: org.created_at,
                accepted_at: org.created_at,
              }
            : null,
          isDemo: true,
          isLoading: false,
          hasCompletedOnboarding: onboarded,
        });
      } else {
        // Supabase mode
        try {
          const { createClient } = await import("@/lib/supabase/client");
          const supabase = createClient();
          const {
            data: { user: authUser },
          } = await supabase.auth.getUser();

          if (!authUser) {
            setState({
              ...defaultState,
              isDemo: false,
              isLoading: false,
            });
            return;
          }

          // Get org membership
          const { data: membership } = await supabase
            .from("grc_team_members")
            .select("*")
            .eq("user_id", authUser.id)
            .limit(1)
            .single();

          let org: Organisation | null = null;
          if (membership) {
            const { data: orgData } = await supabase
              .from("grc_organisations")
              .select("*")
              .eq("id", membership.org_id)
              .single();
            org = orgData;
          }

          setState({
            user: {
              id: authUser.id,
              email: authUser.email ?? "",
              name:
                authUser.user_metadata?.name ??
                authUser.email?.split("@")[0] ??
                "User",
            },
            org,
            membership,
            isDemo: false,
            isLoading: false,
            hasCompletedOnboarding: !!org,
          });
        } catch {
          setState({
            ...defaultState,
            isDemo: false,
            isLoading: false,
          });
        }
      }
    }

    init();
  }, []);

  return (
    <GrcAuthContext.Provider value={state}>{children}</GrcAuthContext.Provider>
  );
}

export function useGrcAuth() {
  return useContext(GrcAuthContext);
}

/**
 * Refresh the auth context (call after onboarding completes, etc.)
 */
export function useRefreshGrcAuth() {
  const [, setTick] = useState(0);

  return () => {
    // Force re-mount of provider by changing a key upstream
    // For demo mode, we just trigger a re-render
    setTick((t) => t + 1);
    window.location.reload();
  };
}

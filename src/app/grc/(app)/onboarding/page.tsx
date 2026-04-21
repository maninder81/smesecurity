"use client";

import { OnboardingWizard } from "@/components/grc/OnboardingWizard";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function OnboardingPage() {
  const { hasCompletedOnboarding, isLoading } = useGrcAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && hasCompletedOnboarding) {
      router.push("/grc/dashboard");
    }
  }, [isLoading, hasCompletedOnboarding, router]);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue" />
      </div>
    );
  }

  return (
    <div className="py-8">
      <OnboardingWizard />
    </div>
  );
}

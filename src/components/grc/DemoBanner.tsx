import { Info } from "lucide-react";

export function DemoBanner() {
  return (
    <div className="mb-6 flex items-start gap-3 rounded-lg border border-blue/20 bg-blue/5 p-4">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue" />
      <div>
        <p className="text-sm font-medium text-navy">
          You&apos;re using TrustGRC in demo mode
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Data is stored locally in your browser and will not persist across
          devices. Connect Supabase to enable cloud storage, team collaboration,
          and full authentication.
        </p>
      </div>
    </div>
  );
}

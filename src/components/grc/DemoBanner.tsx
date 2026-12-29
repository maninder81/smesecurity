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
          Your records are saved in this browser only. They aren&apos;t backed up or shared
          with your other devices, and clearing your browser data removes them.
        </p>
      </div>
    </div>
  );
}

import { ShieldAlert } from "lucide-react";

export function WhyItMatters({ bullets }: { bullets: string[] }) {
  if (bullets.length === 0) return null;
  return (
    <aside className="my-6 rounded-xl border border-amber/30 bg-amber/5 p-5">
      <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-amber">
        <ShieldAlert className="h-4 w-4" />
        Why it matters to your business
      </h2>
      <ul className="mt-3 space-y-2">
        {bullets.map((bullet, i) => (
          <li key={i} className="flex gap-2 text-sm text-foreground">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden />
            {bullet}
          </li>
        ))}
      </ul>
    </aside>
  );
}

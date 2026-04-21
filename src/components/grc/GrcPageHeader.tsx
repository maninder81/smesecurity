import type { ReactNode } from "react";

interface GrcPageHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function GrcPageHeader({ title, description, action }: GrcPageHeaderProps) {
  return (
    <div className="mb-8 flex items-start justify-between">
      <div>
        <h2 className="text-2xl font-bold text-navy">{title}</h2>
        {description && (
          <p className="mt-1 text-muted-foreground">{description}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

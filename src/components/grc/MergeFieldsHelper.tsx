"use client";

import { getAvailableMergeFields } from "@/lib/grc/policies/merge-fields";

interface MergeFieldsHelperProps {
  onInsert: (field: string) => void;
}

export function MergeFieldsHelper({ onInsert }: MergeFieldsHelperProps) {
  const fields = getAvailableMergeFields();

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground">
        Click to insert merge fields:
      </p>
      <div className="flex flex-wrap gap-1.5">
        {fields.map((field) => (
          <button
            key={field.key}
            type="button"
            onClick={() => onInsert(`{{${field.key}}}`)}
            className="inline-flex items-center rounded-md border border-blue/30 bg-blue/5 px-2 py-1 text-xs font-medium text-blue transition-colors hover:bg-blue/10 hover:border-blue/50"
            title={`Insert {{${field.key}}}`}
          >
            {field.label}
          </button>
        ))}
      </div>
    </div>
  );
}

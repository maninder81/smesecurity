"use client";

import { renderMarkdown } from "@/lib/grc/policies/markdown";

interface MarkdownPreviewProps {
  content: string;
}

export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  const html = renderMarkdown(content);

  return (
    <div
      className="prose prose-sm max-w-none
        [&_h1]:text-xl [&_h1]:font-bold [&_h1]:text-navy [&_h1]:mb-3 [&_h1]:mt-6
        [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-navy [&_h2]:mb-2 [&_h2]:mt-5
        [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-navy [&_h3]:mb-2 [&_h3]:mt-4
        [&_p]:text-sm [&_p]:text-muted-foreground [&_p]:mb-3 [&_p]:leading-relaxed
        [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-3
        [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-3
        [&_li]:text-sm [&_li]:text-muted-foreground [&_li]:mb-1
        [&_strong]:text-navy [&_strong]:font-semibold
        [&_hr]:my-4 [&_hr]:border-border
        [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs
        [&_.merge-field]:bg-blue/10 [&_.merge-field]:text-blue [&_.merge-field]:px-1 [&_.merge-field]:py-0.5 [&_.merge-field]:rounded [&_.merge-field]:text-xs [&_.merge-field]:font-mono
        [&_table]:w-full [&_table]:text-sm [&_table]:border-collapse
        [&_th]:border [&_th]:border-border [&_th]:px-3 [&_th]:py-2 [&_th]:bg-muted [&_th]:text-left [&_th]:font-medium
        [&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-2
      "
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

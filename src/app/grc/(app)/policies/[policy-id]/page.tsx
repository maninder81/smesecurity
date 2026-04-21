"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Download,
  Loader2,
  Eye,
  Edit3,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { DemoBanner } from "@/components/grc/DemoBanner";
import { MergeFieldsHelper } from "@/components/grc/MergeFieldsHelper";
import { MarkdownPreview } from "@/components/grc/MarkdownPreview";
import {
  getPolicyById,
  updatePolicy,
  getControlInstances,
} from "@/lib/grc/demo-store";
import { generatePolicyPDF } from "@/lib/grc/reports/policy-pdf";
import type { Policy, PolicyStatus, ControlInstance } from "@/lib/grc/types";

type EditorTab = "edit" | "preview";

export default function PolicyEditorPage() {
  const { isLoading, isDemo, org } = useGrcAuth();
  const params = useParams();
  const router = useRouter();
  const policyId = params["policy-id"] as string;

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [policy, setPolicy] = useState<Policy | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<PolicyStatus>("draft");
  const [tab, setTab] = useState<EditorTab>("edit");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [controls, setControls] = useState<ControlInstance[]>([]);
  const [linkedControlIds, setLinkedControlIds] = useState<string[]>([]);
  const [originalContent, setOriginalContent] = useState("");

  useEffect(() => {
    if (!isLoading) {
      const p = getPolicyById(policyId);
      if (!p) {
        router.push("/grc/policies");
        return;
      }
      setPolicy(p);
      setTitle(p.title);
      setContent(p.content);
      setOriginalContent(p.content);
      setStatus(p.status);
      setLinkedControlIds(p.linked_control_ids);
      setControls(getControlInstances());
    }
  }, [isLoading, policyId, router]);

  function handleContentChange(val: string) {
    setContent(val);
    setDirty(true);
    setSaved(false);
  }

  function handleTitleChange(val: string) {
    setTitle(val);
    setDirty(true);
    setSaved(false);
  }

  function handleStatusChange(val: PolicyStatus) {
    setStatus(val);
    setDirty(true);
    setSaved(false);
  }

  function handleInsertMergeField(field: string) {
    const textarea = textareaRef.current;
    if (!textarea) {
      setContent((prev) => prev + field);
      setDirty(true);
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newContent =
      content.substring(0, start) + field + content.substring(end);

    setContent(newContent);
    setDirty(true);
    setSaved(false);

    // Restore cursor position after state update
    setTimeout(() => {
      textarea.focus();
      const newCursor = start + field.length;
      textarea.setSelectionRange(newCursor, newCursor);
    }, 0);
  }

  function toggleLinkedControl(controlId: string) {
    setLinkedControlIds((prev) =>
      prev.includes(controlId)
        ? prev.filter((id) => id !== controlId)
        : [...prev, controlId]
    );
    setDirty(true);
    setSaved(false);
  }

  async function handleSave() {
    if (!policy) return;
    setSaving(true);
    try {
      const contentChanged = content !== originalContent;
      const updated = updatePolicy(policy.id, {
        title,
        content,
        status,
        linked_control_ids: linkedControlIds,
        version: contentChanged ? policy.version + 1 : policy.version,
      });
      if (updated) {
        setPolicy(updated);
        setOriginalContent(updated.content);
        setDirty(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleExportPDF() {
    if (!org || !policy) return;
    setExporting(true);
    try {
      await generatePolicyPDF(
        { ...policy, title, content, status },
        org
      );
    } finally {
      setExporting(false);
    }
  }

  if (isLoading || !policy) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {isDemo && <DemoBanner />}

      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/grc/policies")}
            className="h-8 w-8 shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Input
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className="text-base font-semibold border-transparent shadow-none px-1 h-8 focus-visible:border-input focus-visible:shadow-sm text-navy"
            placeholder="Policy title..."
          />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {saved && (
            <span className="flex items-center gap-1 text-xs text-green">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Saved
            </span>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportPDF}
            disabled={exporting}
          >
            {exporting ? (
              <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="mr-1.5 h-3.5 w-3.5" />
            )}
            Export PDF
          </Button>
          <Button
            size="sm"
            onClick={handleSave}
            disabled={!dirty || saving}
            className="bg-blue hover:bg-blue/90"
          >
            {saving ? (
              <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="mr-1.5 h-3.5 w-3.5" />
            )}
            Save
          </Button>
        </div>
      </div>

      {/* Metadata row */}
      <div className="flex flex-wrap items-center gap-4 pb-4 border-b">
        <div className="flex items-center gap-2">
          <Label className="text-xs text-muted-foreground">Status</Label>
          <select
            value={status}
            onChange={(e) => handleStatusChange(e.target.value as PolicyStatus)}
            className="text-xs border border-input rounded-md px-2 py-1 bg-background focus:outline-none focus:ring-1 focus:ring-blue"
          >
            <option value="draft">Draft</option>
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-muted-foreground">Version</span>
          <Badge variant="outline" className="text-xs">
            v{policy.version}
          </Badge>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-muted-foreground">Updated</span>
          <span className="text-xs text-navy">
            {new Date(policy.updated_at).toLocaleDateString()}
          </span>
        </div>
        {dirty && (
          <Badge
            variant="outline"
            className="text-xs text-amber border-amber/30 bg-amber/5"
          >
            Unsaved changes
          </Badge>
        )}
      </div>

      {/* Tab switcher */}
      <div className="flex gap-1 border-b">
        <button
          onClick={() => setTab("edit")}
          className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
            tab === "edit"
              ? "border-blue text-blue"
              : "border-transparent text-muted-foreground hover:text-navy"
          }`}
        >
          <Edit3 className="h-3.5 w-3.5" />
          Edit
        </button>
        <button
          onClick={() => setTab("preview")}
          className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
            tab === "preview"
              ? "border-blue text-blue"
              : "border-transparent text-muted-foreground hover:text-navy"
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          Preview
        </button>
      </div>

      {/* Content */}
      {tab === "edit" ? (
        <div className="flex gap-4">
          {/* Main editor */}
          <div className="flex-1 min-w-0">
            <Textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => handleContentChange(e.target.value)}
              className="min-h-[500px] font-mono text-sm resize-y"
              placeholder="Write your policy in Markdown..."
            />
            <p className="mt-2 text-xs text-muted-foreground">
              Use Markdown for formatting. Click merge fields to insert dynamic
              values from your organisation profile.
            </p>
          </div>

          {/* Side panel */}
          <div className="w-56 shrink-0 space-y-4">
            {/* Merge fields helper */}
            <div className="rounded-lg border p-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Merge Fields
              </h4>
              <MergeFieldsHelper onInsert={handleInsertMergeField} />
            </div>

            {/* Linked controls */}
            <div className="rounded-lg border p-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Linked Controls
              </h4>
              {controls.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  Activate a framework to link controls.
                </p>
              ) : (
                <div className="space-y-1 max-h-52 overflow-y-auto">
                  {controls.map((c) => (
                    <label
                      key={c.id}
                      className="flex items-center gap-2 cursor-pointer hover:bg-muted/50 rounded px-1 py-0.5"
                    >
                      <input
                        type="checkbox"
                        checked={linkedControlIds.includes(c.id)}
                        onChange={() => toggleLinkedControl(c.id)}
                        className="rounded text-blue"
                      />
                      <span className="text-xs text-navy truncate">
                        {c.code}
                      </span>
                    </label>
                  ))}
                </div>
              )}
              {linkedControlIds.length > 0 && (
                <p className="mt-2 text-xs text-muted-foreground">
                  {linkedControlIds.length} control
                  {linkedControlIds.length !== 1 ? "s" : ""} linked
                </p>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border">
          <MarkdownPreview content={content} />
        </div>
      )}
    </div>
  );
}

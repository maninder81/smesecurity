"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  Plus,
  Loader2,
  Upload,
  X,
  Link2,
  StickyNote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGrcAuth } from "@/lib/grc/auth-context";
import { GrcPageHeader } from "@/components/grc/GrcPageHeader";
import { DemoBanner } from "@/components/grc/DemoBanner";
import {
  getEvidence,
  addEvidence,
  deleteEvidence,
  getControlInstances,
} from "@/lib/grc/demo-store";
import type { Evidence, EvidenceSourceType, ControlInstance } from "@/lib/grc/types";

const SOURCE_ICONS: Record<string, typeof FileText> = {
  upload: Upload,
  link: Link2,
  note: StickyNote,
};

export default function EvidencePage() {
  const { isLoading, isDemo, org, user } = useGrcAuth();
  const [evidence, setEvidence] = useState<Evidence[]>([]);
  const [controls, setControls] = useState<ControlInstance[]>([]);
  const [showForm, setShowForm] = useState(false);

  // Form
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sourceType, setSourceType] = useState<EvidenceSourceType>("upload");
  const [linkedControl, setLinkedControl] = useState("");

  useEffect(() => {
    if (!isLoading) {
      setEvidence(getEvidence());
      setControls(getControlInstances());
    }
  }, [isLoading]);

  function handleAdd() {
    if (!org || !user || !title) return;
    addEvidence({
      org_id: org.id,
      control_instance_id: linkedControl || null,
      title,
      description,
      file_path: null,
      file_type: null,
      file_size: null,
      source_type: sourceType,
      uploaded_by: user.id,
      tags: [],
    });
    setEvidence(getEvidence());
    setTitle("");
    setDescription("");
    setLinkedControl("");
    setShowForm(false);
  }

  function handleDelete(id: string) {
    deleteEvidence(id);
    setEvidence(getEvidence());
  }

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue" />
      </div>
    );
  }

  return (
    <div>
      {isDemo && <DemoBanner />}

      <GrcPageHeader
        title="Evidence Library"
        description={`${evidence.length} evidence items across all controls.`}
        action={
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue hover:bg-blue/90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Evidence
          </Button>
        }
      />

      {/* Add Evidence Form */}
      {showForm && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">New Evidence</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="ev-title">Title *</Label>
              <Input
                id="ev-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., MFA Configuration Screenshot"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ev-desc">Description</Label>
              <Textarea
                id="ev-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe this evidence..."
                rows={2}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Type</Label>
                <select
                  value={sourceType}
                  onChange={(e) =>
                    setSourceType(e.target.value as EvidenceSourceType)
                  }
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="upload">Document Upload</option>
                  <option value="auto_scan">Auto Scan Result</option>
                  <option value="policy">Policy Document</option>
                  <option value="template">Template</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Link to Control</Label>
                <select
                  value={linkedControl}
                  onChange={(e) => setLinkedControl(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">No link</option>
                  {controls.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code} — {c.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              In demo mode, file uploads store metadata only. Connect Supabase
              for full file storage.
            </p>
            <div className="flex gap-2">
              <Button onClick={handleAdd} disabled={!title} className="bg-blue hover:bg-blue/90">
                Add Evidence
              </Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Evidence List */}
      {evidence.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <FileText className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold text-navy mb-2">
              No Evidence Yet
            </h3>
            <p className="text-sm text-muted-foreground mb-4 max-w-md">
              Upload documents, screenshots, and notes to demonstrate your
              compliance efforts.
            </p>
            <Button
              onClick={() => setShowForm(true)}
              className="bg-blue hover:bg-blue/90"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Your First Evidence
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {evidence.map((ev) => {
            const linkedCtrl = ev.control_instance_id
              ? controls.find((c) => c.id === ev.control_instance_id)
              : null;
            return (
              <Card key={ev.id} className="transition-shadow hover:shadow-sm">
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="rounded-lg bg-blue/10 p-2">
                      <FileText className="h-4 w-4 text-blue" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-navy truncate">
                        {ev.title}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge variant="outline" className="text-xs capitalize">
                          {ev.source_type.replace("_", " ")}
                        </Badge>
                        {linkedCtrl && (
                          <span className="text-xs text-muted-foreground">
                            Linked to {linkedCtrl.code}
                          </span>
                        )}
                        <span className="text-xs text-muted-foreground">
                          {new Date(ev.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(ev.id)}
                    className="h-8 w-8 text-muted-foreground hover:text-red"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

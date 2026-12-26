"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Send,
  Users,
  Eye,
  Edit3,
  CheckCircle,
  AlertCircle,
  Shield,
  Loader2,
  ChevronDown,
  Plus,
  Lock,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// ── Template snippets ──────────────────────────────────────────────────────
const SNIPPETS = [
  {
    label: "🚨 Threat Alert",
    html: `<div style="background:#fef2f2;border-left:4px solid #ef4444;border-radius:4px;padding:16px 20px;margin:20px 0;">
  <p style="color:#991b1b;font-size:13px;font-weight:700;margin:0 0 6px;text-transform:uppercase;letter-spacing:0.05em;">⚠ Threat Alert</p>
  <p style="color:#0F3D33;font-size:15px;font-weight:600;margin:0 0 6px;">Alert Title Here</p>
  <p style="color:#64748b;font-size:14px;line-height:1.6;margin:0;">Description of the threat and what SMEs should do.</p>
</div>`,
  },
  {
    label: "💡 Security Tip",
    html: `<div style="background:#E8EEEA;border-left:4px solid #0B6B57;border-radius:4px;padding:16px 20px;margin:20px 0;">
  <p style="color:#1d4ed8;font-size:13px;font-weight:700;margin:0 0 6px;text-transform:uppercase;letter-spacing:0.05em;">💡 Security Tip</p>
  <p style="color:#0F3D33;font-size:14px;line-height:1.6;margin:0;">Your tip content here. Keep it practical and actionable.</p>
</div>`,
  },
  {
    label: "📋 Numbered List",
    html: `<h2 style="color:#0F3D33;font-size:18px;font-weight:700;margin:24px 0 12px;">Section Title</h2>
<ol style="color:#64748b;font-size:14px;line-height:1.8;margin:0;padding-left:20px;">
  <li style="margin-bottom:8px;"><strong style="color:#0F3D33;">First item</strong> — explanation here.</li>
  <li style="margin-bottom:8px;"><strong style="color:#0F3D33;">Second item</strong> — explanation here.</li>
  <li style="margin-bottom:8px;"><strong style="color:#0F3D33;">Third item</strong> — explanation here.</li>
</ol>`,
  },
  {
    label: "🔗 CTA Button",
    html: `<div style="text-align:center;margin:28px 0;">
  <a href="https://smesecurity.com/tools" style="display:inline-block;background:#0B6B57;color:#fff;font-size:14px;font-weight:600;padding:12px 28px;border-radius:8px;text-decoration:none;">→ Button Label Here</a>
</div>`,
  },
  {
    label: "📰 Paragraph",
    html: `<p style="color:#64748b;font-size:15px;line-height:1.7;margin:0 0 16px;">Your paragraph text here. Write clearly and concisely for a business audience.</p>`,
  },
  {
    label: "📊 Stat Block",
    html: `<div style="display:flex;gap:16px;margin:24px 0;flex-wrap:wrap;">
  <div style="flex:1;min-width:120px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;text-align:center;">
    <p style="color:#0B6B57;font-size:28px;font-weight:700;margin:0;">43%</p>
    <p style="color:#64748b;font-size:12px;margin:4px 0 0;">Stat label</p>
  </div>
  <div style="flex:1;min-width:120px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;text-align:center;">
    <p style="color:#ef4444;font-size:28px;font-weight:700;margin:0;">2.4x</p>
    <p style="color:#64748b;font-size:12px;margin:4px 0 0;">Stat label</p>
  </div>
</div>`,
  },
  {
    label: "✅ Checklist",
    html: `<h2 style="color:#0F3D33;font-size:18px;font-weight:700;margin:24px 0 12px;">Your Action Checklist</h2>
<ul style="list-style:none;margin:0;padding:0;">
  <li style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid #f1f5f9;"><span style="color:#22c55e;font-size:16px;flex-shrink:0;">✓</span><span style="color:#64748b;font-size:14px;">First checklist item</span></li>
  <li style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid #f1f5f9;"><span style="color:#22c55e;font-size:16px;flex-shrink:0;">✓</span><span style="color:#64748b;font-size:14px;">Second checklist item</span></li>
  <li style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;"><span style="color:#22c55e;font-size:16px;flex-shrink:0;">✓</span><span style="color:#64748b;font-size:14px;">Third checklist item</span></li>
</ul>`,
  },
  {
    label: "➖ Divider",
    html: `<hr style="border:none;border-top:1px solid #e2e8f0;margin:28px 0;" />`,
  },
];

// ── Email preview wrapper (mirrors route.ts wrapInTemplate) ───────────────
function buildPreviewHtml(subject: string, previewText: string, innerHtml: string): string {
  const month = new Date().toLocaleDateString("en-AU", { month: "long", year: "numeric" });
  const year = new Date().getFullYear();
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
  ${previewText ? `<span style="display:none;max-height:0;overflow:hidden;">${previewText}&nbsp;&zwnj;&nbsp;&zwnj;</span>` : ""}
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; margin: 0; padding: 40px 16px;">
  <div style="max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 4px rgba(0,0,0,0.08);">
    <div style="background: #0F3D33; padding: 24px 40px; display: flex; align-items: center; justify-content: space-between;">
      <p style="color: #FFB31A; font-size: 20px; font-weight: 700; margin: 0;">🛡️ SME<span style="color: #fff;">Security</span></p>
      <p style="color: #64748b; font-size: 12px; margin: 0;">${month}</p>
    </div>
    <div style="padding: 36px 40px;">${innerHtml || '<p style="color:#94a3b8;font-style:italic;">Nothing to preview yet…</p>'}</div>
    <div style="background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 24px 40px; text-align: center;">
      <p style="color: #64748b; font-size: 13px; margin: 0 0 8px;">
        <a href="https://smesecurity.com" style="color: #0B6B57; text-decoration: none;">smesecurity.com</a>
        &nbsp;·&nbsp;
        <a href="https://smesecurity.com/tools" style="color: #64748b; text-decoration: none;">Free Tools</a>
        &nbsp;·&nbsp;
        <a href="https://smesecurity.com/news" style="color: #64748b; text-decoration: none;">News</a>
      </p>
      <p style="color: #94a3b8; font-size: 11px; margin: 0;">
        © ${year} SME Security. You're receiving this because you subscribed at smesecurity.com.
        <a href="#" style="color: #94a3b8;">Unsubscribe</a>
      </p>
    </div>
  </div>
</body>
</html>`;
}

// ── Main component ─────────────────────────────────────────────────────────
export default function NewsletterAdminPage() {
  // Auth
  const [keyInput, setKeyInput] = useState("");
  const [adminKey, setAdminKey] = useState("");
  const [authError, setAuthError] = useState("");

  // Stats
  const [stats, setStats] = useState<{ subscribers: number; configured: boolean } | null>(null);
  const [statsLoading, setStatsLoading] = useState(false);

  // Composer
  const [subject, setSubject] = useState("");
  const [previewText, setPreviewText] = useState("");
  const [content, setContent] = useState("");
  const [activeTab, setActiveTab] = useState<"compose" | "preview">("compose");

  // Send state
  const [sending, setSending] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [result, setResult] = useState<{ success?: string; error?: string } | null>(null);

  // Snippet dropdown
  const [snippetOpen, setSnippetOpen] = useState(false);

  // Load key from session
  useEffect(() => {
    const saved = sessionStorage.getItem("smes_admin_key");
    if (saved) setAdminKey(saved);
  }, []);

  const fetchStats = useCallback(async (key: string) => {
    setStatsLoading(true);
    try {
      const res = await fetch("/api/newsletter/send", {
        headers: { "x-admin-key": key },
      });
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (adminKey) fetchStats(adminKey);
  }, [adminKey, fetchStats]);

  function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    if (!keyInput.trim()) return;
    // We'll verify by fetching stats
    setAuthError("");
    fetch("/api/newsletter/send", {
      headers: { "x-admin-key": keyInput.trim() },
    }).then((res) => {
      if (res.ok) {
        sessionStorage.setItem("smes_admin_key", keyInput.trim());
        setAdminKey(keyInput.trim());
        setKeyInput("");
      } else {
        setAuthError("Invalid admin key. Check your NEWSLETTER_ADMIN_KEY environment variable.");
      }
    });
  }

  function insertSnippet(html: string) {
    setContent((prev) => (prev ? prev + "\n\n" + html : html));
    setSnippetOpen(false);
  }

  async function handleSend() {
    if (!subject.trim() || !content.trim()) return;
    setSending(true);
    setResult(null);
    try {
      const res = await fetch("/api/newsletter/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({ subject, previewText, html: content }),
      });
      const data = await res.json();
      if (res.ok) {
        setResult({ success: `Newsletter sent! Broadcast ID: ${data.id ?? "—"}` });
        setConfirmOpen(false);
        // Refresh stats
        fetchStats(adminKey);
      } else {
        setResult({ error: data.error ?? "Send failed." });
        setConfirmOpen(false);
      }
    } catch {
      setResult({ error: "Network error. Please try again." });
      setConfirmOpen(false);
    } finally {
      setSending(false);
    }
  }

  // ── Login screen ──────────────────────────────────────────────────────
  if (!adminKey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue/10">
              <Lock className="h-6 w-6 text-blue" />
            </div>
            <CardTitle className="text-xl text-navy">Newsletter Admin</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">Enter your admin key to continue</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAuth} className="space-y-4">
              <div>
                <Label htmlFor="admin-key">Admin Key</Label>
                <Input
                  id="admin-key"
                  type="password"
                  placeholder="••••••••••••"
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  className="mt-1"
                  autoFocus
                />
              </div>
              {authError && (
                <p className="text-sm text-red-500 flex items-center gap-1.5">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  {authError}
                </p>
              )}
              <Button type="submit" className="w-full bg-blue hover:bg-blue/90">
                <Shield className="mr-2 h-4 w-4" />
                Authenticate
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Set <code className="font-mono bg-slate-100 px-1 rounded">NEWSLETTER_ADMIN_KEY</code> in your .env
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ── Main admin UI ─────────────────────────────────────────────────────
  const canSend = subject.trim().length > 0 && content.trim().length > 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy flex items-center gap-2">
            <Send className="h-6 w-6 text-blue" />
            Newsletter Admin
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Compose and send newsletters to your subscriber list
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => fetchStats(adminKey)}
            disabled={statsLoading}
          >
            <RefreshCw className={`h-4 w-4 mr-1 ${statsLoading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              sessionStorage.removeItem("smes_admin_key");
              setAdminKey("");
            }}
          >
            Sign Out
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* ── Composer (2/3 width) ─────────────────────────────────── */}
        <div className="lg:col-span-2 space-y-4">
          {/* Tab header */}
          <div className="flex rounded-lg border bg-muted/30 p-1 w-fit gap-1">
            <button
              onClick={() => setActiveTab("compose")}
              className={`flex items-center gap-1.5 rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
                activeTab === "compose"
                  ? "bg-white text-navy shadow-sm"
                  : "text-muted-foreground hover:text-navy"
              }`}
            >
              <Edit3 className="h-3.5 w-3.5" />
              Compose
            </button>
            <button
              onClick={() => setActiveTab("preview")}
              className={`flex items-center gap-1.5 rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
                activeTab === "preview"
                  ? "bg-white text-navy shadow-sm"
                  : "text-muted-foreground hover:text-navy"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Preview
            </button>
          </div>

          {activeTab === "compose" ? (
            <Card>
              <CardContent className="pt-6 space-y-4">
                {/* Subject */}
                <div>
                  <Label htmlFor="subject">
                    Subject Line <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="subject"
                    placeholder="e.g. ⚠ New Ransomware Targeting AU SMEs — Protect Yourself Now"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    Aim for 40–60 chars for best open rates.{" "}
                    <span className={subject.length > 60 ? "text-amber-500" : "text-green-600"}>
                      {subject.length} chars
                    </span>
                  </p>
                </div>

                {/* Preview text */}
                <div>
                  <Label htmlFor="preview">Preview Text</Label>
                  <Input
                    id="preview"
                    placeholder="e.g. 3 steps to take right now before you're exposed…"
                    value={previewText}
                    onChange={(e) => setPreviewText(e.target.value)}
                    className="mt-1"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    Shows after the subject line in inbox — use it as a second hook.
                  </p>
                </div>

                {/* Content with snippet toolbar */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <Label htmlFor="content">
                      Email Body (HTML) <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setSnippetOpen(!snippetOpen)}
                        className="text-xs gap-1"
                      >
                        <Plus className="h-3 w-3" />
                        Insert Block
                        <ChevronDown className="h-3 w-3" />
                      </Button>
                      {snippetOpen && (
                        <div className="absolute right-0 top-full mt-1 z-50 bg-white border border-border rounded-lg shadow-lg w-56 py-1">
                          {SNIPPETS.map((s) => (
                            <button
                              key={s.label}
                              onClick={() => insertSnippet(s.html)}
                              className="w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors"
                            >
                              {s.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Paste HTML here or use the Insert Block button above to build your email…"
                    rows={18}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-mono ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-y"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    This content is wrapped in the SME Security branded email template automatically.
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground font-normal">
                  Preview — {subject || "(no subject)"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <iframe
                  srcDoc={buildPreviewHtml(subject, previewText, content)}
                  className="w-full border border-border rounded-lg"
                  style={{ height: 600 }}
                  title="Email Preview"
                  sandbox="allow-same-origin"
                />
              </CardContent>
            </Card>
          )}

          {/* Send result */}
          {result && (
            <div
              className={`flex items-start gap-3 rounded-lg p-4 ${
                result.success ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
              }`}
            >
              {result.success ? (
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              )}
              <p className={`text-sm ${result.success ? "text-green-700" : "text-red-700"}`}>
                {result.success ?? result.error}
              </p>
            </div>
          )}
        </div>

        {/* ── Sidebar (1/3 width) ──────────────────────────────────── */}
        <div className="space-y-4">
          {/* Stats */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-navy flex items-center gap-2">
                <Users className="h-4 w-4 text-blue" />
                Audience
              </CardTitle>
            </CardHeader>
            <CardContent>
              {statsLoading ? (
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading…
                </div>
              ) : stats ? (
                <div className="space-y-3">
                  <div>
                    <p className="text-3xl font-bold text-navy">{stats.subscribers.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Active subscribers</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${stats.configured ? "bg-green-500" : "bg-amber-400"}`} />
                    <p className="text-xs text-muted-foreground">
                      {stats.configured ? "Resend connected" : "Resend not configured"}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Could not load stats</p>
              )}
            </CardContent>
          </Card>

          {/* Send card */}
          <Card className={`border-2 ${canSend ? "border-blue/30" : "border-border"}`}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-navy">Send Newsletter</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Summary */}
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subject</span>
                  <span className={`font-medium truncate max-w-[130px] ${subject ? "text-navy" : "text-muted-foreground italic"}`}>
                    {subject || "Not set"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Preview text</span>
                  <span className={previewText ? "text-navy font-medium" : "text-muted-foreground italic"}>
                    {previewText ? "Set" : "Not set"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Content</span>
                  <span className={content ? "text-green-600 font-medium" : "text-muted-foreground italic"}>
                    {content ? `${content.length} chars` : "Empty"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recipients</span>
                  <span className="text-navy font-medium">
                    {stats?.subscribers ?? "—"} subscribers
                  </span>
                </div>
              </div>

              <div className="border-t pt-3">
                {confirmOpen ? (
                  <div className="space-y-2">
                    <p className="text-xs text-amber-700 bg-amber-50 rounded p-2 border border-amber-200">
                      ⚠ This will send to <strong>{stats?.subscribers ?? "all"}</strong> subscribers. Are you sure?
                    </p>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleSend}
                        disabled={sending}
                        className="flex-1 bg-blue hover:bg-blue/90 text-xs"
                        size="sm"
                      >
                        {sending ? (
                          <Loader2 className="h-3 w-3 animate-spin mr-1" />
                        ) : (
                          <Send className="h-3 w-3 mr-1" />
                        )}
                        {sending ? "Sending…" : "Confirm Send"}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setConfirmOpen(false)}
                        className="flex-1 text-xs"
                        disabled={sending}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    onClick={() => { setResult(null); setConfirmOpen(true); }}
                    disabled={!canSend}
                    className="w-full bg-blue hover:bg-blue/90"
                    size="sm"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send to Subscribers
                  </Button>
                )}
              </div>

              {!canSend && (
                <p className="text-xs text-muted-foreground">
                  Fill in Subject and Content to enable sending.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Tips */}
          <Card className="bg-slate-50 border-slate-200">
            <CardContent className="pt-4">
              <p className="text-xs font-semibold text-navy mb-2">Sending tips</p>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                <li>• Best days: Tuesday–Thursday, 9–11am</li>
                <li>• Preview first using the Preview tab</li>
                <li>• Subject lines with numbers get 20% higher opens</li>
                <li>• Keep content under 500 words for best CTR</li>
                <li>• Every send has an automatic unsubscribe link</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

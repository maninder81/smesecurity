"use client";

import type { Organisation, FrameworkProgress, Risk, ControlInstance, Task, Incident } from "../types";

interface ReportData {
  org: Organisation;
  overallScore: number;
  grade: string;
  frameworkScores: FrameworkProgress[];
  risks: Risk[];
  topControls: { code: string; title: string; framework: string }[];
  generatedAt: string;
}

export interface FullReportData extends ReportData {
  controls: ControlInstance[];
  tasks: Task[];
  incidents: Incident[];
}

export async function generateComplianceReport(data: ReportData): Promise<void> {
  // Dynamic import to avoid SSR issues
  const { default: jsPDF } = await import("jspdf");
  const autoTableModule = await import("jspdf-autotable");

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;

  // ── Colours ──────────────────────────────────────────────────────
  const navy: [number, number, number] = [15, 23, 42];
  const blue: [number, number, number] = [59, 130, 246];
  const gray: [number, number, number] = [107, 114, 128];
  const white: [number, number, number] = [255, 255, 255];

  // ── Cover Page ───────────────────────────────────────────────────
  doc.setFillColor(...navy);
  doc.rect(0, 0, pageWidth, 297, "F");

  doc.setTextColor(...white);
  doc.setFontSize(32);
  doc.text("Compliance Report", margin, 80);

  doc.setFontSize(16);
  doc.setTextColor(180, 200, 255);
  doc.text(data.org.name, margin, 100);

  doc.setFontSize(12);
  doc.text(`Generated: ${data.generatedAt}`, margin, 115);

  // Score circle
  const cx = pageWidth / 2;
  const cy = 180;
  doc.setDrawColor(...blue);
  doc.setLineWidth(3);
  doc.circle(cx, cy, 30);
  doc.setTextColor(...white);
  doc.setFontSize(36);
  doc.text(`${Math.round(data.overallScore)}%`, cx, cy + 5, {
    align: "center",
  });
  doc.setFontSize(14);
  doc.text(`Grade: ${data.grade}`, cx, cy + 20, { align: "center" });

  doc.setFontSize(10);
  doc.setTextColor(150, 170, 200);
  doc.text("SME Security — TrustGRC", cx, 270, { align: "center" });

  // ── Executive Summary Page ──────────────────────────────────────
  doc.addPage();
  doc.setTextColor(...navy);
  doc.setFontSize(22);
  doc.text("Executive Summary", margin, 30);

  doc.setDrawColor(...blue);
  doc.setLineWidth(1);
  doc.line(margin, 35, pageWidth - margin, 35);

  doc.setFontSize(11);
  doc.setTextColor(...gray);
  let y = 50;

  const totalControls = data.frameworkScores.reduce(
    (s, f) => s + f.total_controls,
    0
  );
  const implemented = data.frameworkScores.reduce(
    (s, f) => s + f.implemented,
    0
  );
  const inProgress = data.frameworkScores.reduce(
    (s, f) => s + f.in_progress,
    0
  );
  const notStarted = data.frameworkScores.reduce(
    (s, f) => s + f.not_started,
    0
  );

  const summaryItems = [
    `Overall Compliance Score: ${Math.round(data.overallScore)}% (Grade ${data.grade})`,
    `Active Frameworks: ${data.frameworkScores.length}`,
    `Total Controls: ${totalControls}`,
    `Implemented: ${implemented} (${totalControls ? Math.round((implemented / totalControls) * 100) : 0}%)`,
    `In Progress: ${inProgress}`,
    `Not Started: ${notStarted}`,
    `Open Risks: ${data.risks.filter((r) => r.status === "open").length}`,
    `Organisation: ${data.org.name}`,
    `Industry: ${data.org.industry.replace("_", " ")}`,
    `Country: ${data.org.country}`,
  ];

  for (const item of summaryItems) {
    doc.text(`• ${item}`, margin, y);
    y += 8;
  }

  // ── Framework Details ───────────────────────────────────────────
  doc.addPage();
  doc.setTextColor(...navy);
  doc.setFontSize(22);
  doc.text("Framework Progress", margin, 30);
  doc.setDrawColor(...blue);
  doc.line(margin, 35, pageWidth - margin, 35);

  const fwTableData = data.frameworkScores.map((f) => [
    f.framework_name,
    `${Math.round(f.score)}%`,
    String(f.implemented),
    String(f.in_progress),
    String(f.not_started),
    String(f.total_controls),
  ]);

  (doc as unknown as { autoTable: (options: Record<string, unknown>) => void }).autoTable({
    startY: 45,
    head: [
      ["Framework", "Score", "Done", "In Progress", "Not Started", "Total"],
    ],
    body: fwTableData,
    headStyles: {
      fillColor: navy,
      textColor: white,
      fontSize: 10,
    },
    bodyStyles: {
      fontSize: 9,
      textColor: gray,
    },
    alternateRowStyles: {
      fillColor: [245, 247, 250],
    },
    margin: { left: margin, right: margin },
  });

  // ── Risk Summary ────────────────────────────────────────────────
  if (data.risks.length > 0) {
    doc.addPage();
    doc.setTextColor(...navy);
    doc.setFontSize(22);
    doc.text("Risk Summary", margin, 30);
    doc.setDrawColor(...blue);
    doc.line(margin, 35, pageWidth - margin, 35);

    const topRisks = [...data.risks]
      .sort((a, b) => b.inherent_score - a.inherent_score)
      .slice(0, 10);

    const riskTableData = topRisks.map((r) => [
      r.title,
      r.category,
      `${r.likelihood} × ${r.impact}`,
      String(r.inherent_score),
      r.treatment,
      r.status,
    ]);

    (doc as unknown as { autoTable: (options: Record<string, unknown>) => void }).autoTable({
      startY: 45,
      head: [
        ["Risk", "Category", "L × I", "Score", "Treatment", "Status"],
      ],
      body: riskTableData,
      headStyles: {
        fillColor: navy,
        textColor: white,
        fontSize: 10,
      },
      bodyStyles: {
        fontSize: 9,
        textColor: gray,
      },
      alternateRowStyles: {
        fillColor: [245, 247, 250],
      },
      margin: { left: margin, right: margin },
      columnStyles: {
        0: { cellWidth: 50 },
      },
    });
  }

  // ── Recommendations ─────────────────────────────────────────────
  if (data.topControls.length > 0) {
    doc.addPage();
    doc.setTextColor(...navy);
    doc.setFontSize(22);
    doc.text("Recommended Next Steps", margin, 30);
    doc.setDrawColor(...blue);
    doc.line(margin, 35, pageWidth - margin, 35);

    const recTableData = data.topControls.map((c, i) => [
      String(i + 1),
      c.code,
      c.title,
      c.framework,
    ]);

    (doc as unknown as { autoTable: (options: Record<string, unknown>) => void }).autoTable({
      startY: 45,
      head: [["#", "Code", "Control", "Framework"]],
      body: recTableData,
      headStyles: {
        fillColor: navy,
        textColor: white,
        fontSize: 10,
      },
      bodyStyles: {
        fontSize: 9,
        textColor: gray,
      },
      alternateRowStyles: {
        fillColor: [245, 247, 250],
      },
      margin: { left: margin, right: margin },
      columnStyles: {
        0: { cellWidth: 10 },
        1: { cellWidth: 25 },
      },
    });
  }

  // ── Footer on all pages ─────────────────────────────────────────
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(160, 160, 160);
    doc.text(
      `SME Security — TrustGRC | Page ${i} of ${totalPages}`,
      cx,
      290,
      { align: "center" }
    );
  }

  // ── Download ────────────────────────────────────────────────────
  doc.save(
    `compliance-report-${data.org.name.toLowerCase().replace(/\s+/g, "-")}-${new Date().toISOString().slice(0, 10)}.pdf`
  );
}

// ── Helper shared by new report types ────────────────────────────

type AutoTableDoc = { autoTable: (opts: Record<string, unknown>) => void };
type JsPDFWithAutoTable = InstanceType<typeof import("jspdf").default> & AutoTableDoc;

function addPageHeader(doc: JsPDFWithAutoTable, title: string, subtitle: string, pageWidth: number, margin: number) {
  const navy: [number, number, number] = [15, 23, 42];
  const blue: [number, number, number] = [59, 130, 246];
  doc.setFillColor(...navy);
  doc.rect(0, 0, pageWidth, 22, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(13);
  doc.text(title, margin, 14);
  doc.setFontSize(8);
  doc.setTextColor(180, 200, 255);
  doc.text(subtitle, pageWidth - margin, 14, { align: "right" });
  doc.setDrawColor(...blue);
  doc.setLineWidth(0.5);
  doc.line(margin, 24, pageWidth - margin, 24);
}

function scoreColour(score: number): [number, number, number] {
  if (score >= 80) return [16, 185, 129];
  if (score >= 50) return [245, 158, 11];
  return [239, 68, 68];
}

// ── Executive Summary Report (2-page C-suite) ─────────────────────

export async function generateExecutiveSummaryReport(data: ReportData): Promise<void> {
  const { default: jsPDF } = await import("jspdf");
  await import("jspdf-autotable");

  const doc = new jsPDF() as JsPDFWithAutoTable;
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const navy: [number, number, number] = [15, 23, 42];
  const blue: [number, number, number] = [59, 130, 246];
  const gray: [number, number, number] = [100, 116, 139];
  const white: [number, number, number] = [255, 255, 255];

  // Cover
  doc.setFillColor(...navy);
  doc.rect(0, 0, pageWidth, 297, "F");
  doc.setTextColor(...white);
  doc.setFontSize(28);
  doc.text("Executive Summary", margin, 70);
  doc.setFontSize(14);
  doc.setTextColor(180, 200, 255);
  doc.text("Cybersecurity Compliance Overview", margin, 85);
  doc.setFontSize(12);
  doc.text(data.org.name, margin, 100);
  doc.text(data.generatedAt, margin, 112);

  const cx = pageWidth / 2;
  const col = scoreColour(data.overallScore);
  doc.setDrawColor(...col);
  doc.setFillColor(...col);
  doc.setLineWidth(2);
  doc.circle(cx, 185, 28, "D");
  doc.setTextColor(...white);
  doc.setFontSize(30);
  doc.text(`${Math.round(data.overallScore)}%`, cx, 189, { align: "center" });
  doc.setFontSize(11);
  doc.text("Overall Score", cx, 200, { align: "center" });
  doc.setFontSize(16);
  doc.text(`Grade ${data.grade}`, cx, 215, { align: "center" });

  doc.setFontSize(8);
  doc.setTextColor(150, 170, 200);
  doc.text("SME Security — TrustGRC | CONFIDENTIAL", cx, 278, { align: "center" });

  // Summary page
  doc.addPage();
  addPageHeader(doc, "Executive Summary", `${data.org.name} · ${data.generatedAt}`, pageWidth, margin);

  let y = 34;
  const totalControls = data.frameworkScores.reduce((s, f) => s + f.total_controls, 0);
  const implemented = data.frameworkScores.reduce((s, f) => s + f.implemented, 0);
  const openRisks = data.risks.filter((r) => r.status === "open").length;
  const criticalRisks = data.risks.filter((r) => r.inherent_score >= 20).length;

  // Key metrics boxes
  const metrics = [
    { label: "Compliance Score", value: `${Math.round(data.overallScore)}%`, note: `Grade ${data.grade}` },
    { label: "Controls Implemented", value: `${implemented}/${totalControls}`, note: `${totalControls ? Math.round(implemented/totalControls*100) : 0}% complete` },
    { label: "Open Risks", value: String(openRisks), note: `${criticalRisks} critical` },
    { label: "Frameworks Active", value: String(data.frameworkScores.length), note: "" },
  ];

  const boxW = (pageWidth - margin * 2 - 9) / 4;
  metrics.forEach((m, i) => {
    const bx = margin + i * (boxW + 3);
    doc.setFillColor(245, 247, 252);
    doc.roundedRect(bx, y, boxW, 22, 2, 2, "F");
    doc.setTextColor(...navy);
    doc.setFontSize(16);
    doc.text(m.value, bx + boxW / 2, y + 10, { align: "center" });
    doc.setFontSize(7);
    doc.setTextColor(...gray);
    doc.text(m.label, bx + boxW / 2, y + 16, { align: "center" });
    if (m.note) doc.text(m.note, bx + boxW / 2, y + 20, { align: "center" });
  });

  y += 30;

  // Framework scores table
  doc.setTextColor(...navy);
  doc.setFontSize(11);
  doc.text("Framework Performance", margin, y);
  y += 4;
  doc.autoTable({
    startY: y,
    head: [["Framework", "Score", "Implemented", "In Progress", "Not Started"]],
    body: data.frameworkScores.map((f) => [
      f.framework_name,
      `${Math.round(f.score)}%`,
      String(f.implemented),
      String(f.in_progress),
      String(f.not_started),
    ]),
    headStyles: { fillColor: navy, textColor: white, fontSize: 9 },
    bodyStyles: { fontSize: 8, textColor: gray },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    margin: { left: margin, right: margin },
  });

  const afterTable = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable?.finalY ?? y + 40;
  y = afterTable + 8;

  // Top risks
  if (data.risks.length > 0 && y < 240) {
    doc.setTextColor(...navy);
    doc.setFontSize(11);
    doc.text("Top Risks", margin, y);
    y += 4;
    const topRisks = [...data.risks].sort((a, b) => b.inherent_score - a.inherent_score).slice(0, 5);
    doc.autoTable({
      startY: y,
      head: [["Risk", "Score", "Treatment", "Status"]],
      body: topRisks.map((r) => [r.title, String(r.inherent_score), r.treatment, r.status]),
      headStyles: { fillColor: navy, textColor: white, fontSize: 9 },
      bodyStyles: { fontSize: 8, textColor: gray },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      margin: { left: margin, right: margin },
      columnStyles: { 0: { cellWidth: 80 } },
    });
  }

  // Footer
  const totalPages = doc.getNumberOfPages();
  for (let i = 2; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setTextColor(160, 160, 160);
    doc.text(`SME Security — TrustGRC | Page ${i} of ${totalPages} | CONFIDENTIAL`, cx, 290, { align: "center" });
  }

  doc.save(`executive-summary-${data.org.name.toLowerCase().replace(/\s+/g, "-")}-${new Date().toISOString().slice(0,10)}.pdf`);
}

// ── Board Report (governance-focused) ────────────────────────────

export async function generateBoardReport(data: ReportData): Promise<void> {
  const { default: jsPDF } = await import("jspdf");
  await import("jspdf-autotable");

  const doc = new jsPDF() as JsPDFWithAutoTable;
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const navy: [number, number, number] = [15, 23, 42];
  const blue: [number, number, number] = [59, 130, 246];
  const gray: [number, number, number] = [100, 116, 139];
  const white: [number, number, number] = [255, 255, 255];
  const cx = pageWidth / 2;

  // Cover
  doc.setFillColor(...navy);
  doc.rect(0, 0, pageWidth, 297, "F");
  doc.setFillColor(...blue);
  doc.rect(0, 120, pageWidth, 2, "F");
  doc.setTextColor(...white);
  doc.setFontSize(26);
  doc.text("Board Cybersecurity Report", margin, 100);
  doc.setFontSize(13);
  doc.setTextColor(180, 200, 255);
  doc.text(data.org.name, margin, 115);
  doc.setFontSize(11);
  doc.text(data.generatedAt, margin, 128);
  doc.setFontSize(9);
  doc.text("Prepared by: TrustGRC — SME Security", margin, 142);
  doc.setTextColor(150, 170, 200);
  doc.setFontSize(8);
  doc.text("BOARD CONFIDENTIAL", cx, 278, { align: "center" });

  // Page 2: Governance snapshot
  doc.addPage();
  addPageHeader(doc, "Board Cybersecurity Report", data.generatedAt, pageWidth, margin);
  let y = 34;

  doc.setTextColor(...navy);
  doc.setFontSize(13);
  doc.text("Governance Snapshot", margin, y);
  y += 6;
  doc.setFontSize(8);
  doc.setTextColor(...gray);
  doc.text(
    `This report summarises the cybersecurity compliance posture of ${data.org.name} as at ${data.generatedAt}. ` +
    `It covers active compliance frameworks, key risk indicators, and recommended board-level actions.`,
    margin, y, { maxWidth: pageWidth - margin * 2 }
  );
  y += 14;

  const totalControls = data.frameworkScores.reduce((s, f) => s + f.total_controls, 0);
  const implemented = data.frameworkScores.reduce((s, f) => s + f.implemented, 0);
  const criticalRisks = data.risks.filter((r) => r.inherent_score >= 20).length;
  const highRisks = data.risks.filter((r) => r.inherent_score >= 12 && r.inherent_score < 20).length;
  const openRisks = data.risks.filter((r) => r.status === "open").length;

  const kpis = [
    ["Compliance Score", `${Math.round(data.overallScore)}%  (Grade ${data.grade})`],
    ["Controls Implemented", `${implemented} of ${totalControls} (${totalControls ? Math.round(implemented/totalControls*100) : 0}%)`],
    ["Active Frameworks", String(data.frameworkScores.length)],
    ["Open Risks", String(openRisks)],
    ["Critical Risks (score ≥20)", String(criticalRisks)],
    ["High Risks (score 12–19)", String(highRisks)],
    ["Industry", data.org.industry.replace(/_/g, " ")],
    ["Region", data.org.country],
  ];

  doc.autoTable({
    startY: y,
    head: [["Key Performance Indicator", "Value"]],
    body: kpis,
    headStyles: { fillColor: navy, textColor: white, fontSize: 9 },
    bodyStyles: { fontSize: 9, textColor: gray },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    margin: { left: margin, right: margin },
    columnStyles: { 0: { cellWidth: 100 } },
  });

  const afterKPIs = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable?.finalY ?? y + 60;
  y = afterKPIs + 10;

  // Framework scores
  doc.setTextColor(...navy);
  doc.setFontSize(11);
  doc.text("Framework Compliance Scores", margin, y);
  y += 4;
  doc.autoTable({
    startY: y,
    head: [["Framework", "Score", "Status"]],
    body: data.frameworkScores.map((f) => [
      f.framework_name,
      `${Math.round(f.score)}%`,
      f.score >= 80 ? "On Track" : f.score >= 50 ? "Needs Attention" : "At Risk",
    ]),
    headStyles: { fillColor: navy, textColor: white, fontSize: 9 },
    bodyStyles: { fontSize: 9 },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    margin: { left: margin, right: margin },
    didParseCell: (data: { row: { index: number }; column: { index: number }; cell: { styles: { textColor: [number,number,number] } }; table: { body: { cells: Record<number, { text: string[] }> }[] } }) => {
      if (data.column.index === 2 && data.row.index >= 0) {
        const val = data.table.body[data.row.index]?.cells[2]?.text[0];
        if (val === "At Risk") data.cell.styles.textColor = [239, 68, 68];
        else if (val === "Needs Attention") data.cell.styles.textColor = [245, 158, 11];
        else data.cell.styles.textColor = [16, 185, 129];
      }
    },
  });

  // Page 3: Recommendations + Risk appetite
  doc.addPage();
  addPageHeader(doc, "Board Actions & Risk Appetite", data.generatedAt, pageWidth, margin);
  y = 34;

  doc.setTextColor(...navy);
  doc.setFontSize(11);
  doc.text("Recommended Board Actions", margin, y);
  y += 5;

  const actions: string[] = [];
  if (data.overallScore < 60) actions.push("Commission a formal cybersecurity risk assessment and set a compliance improvement target.");
  if (criticalRisks > 0) actions.push(`Address ${criticalRisks} critical risk(s) immediately — escalate to risk committee.`);
  if (data.frameworkScores.some((f) => f.score < 40)) actions.push("At least one framework is significantly below target. Allocate budget for remediation.");
  actions.push("Ensure all compliance framework review dates are tracked and owned by a named individual.");
  actions.push("Review and approve the organisation's Incident Response Plan.");
  if (actions.length === 0) actions.push("Continue current compliance programme. Schedule next board review.");

  doc.setFontSize(9);
  doc.setTextColor(...gray);
  for (const action of actions) {
    doc.text(`• ${action}`, margin, y, { maxWidth: pageWidth - margin * 2 });
    y += 10;
  }

  y += 4;
  doc.setTextColor(...navy);
  doc.setFontSize(11);
  doc.text("Risk Register Summary", margin, y);
  y += 4;

  if (data.risks.length > 0) {
    const topRisks = [...data.risks].sort((a, b) => b.inherent_score - a.inherent_score).slice(0, 8);
    doc.autoTable({
      startY: y,
      head: [["Risk", "Score", "Treatment", "Status"]],
      body: topRisks.map((r) => [r.title, String(r.inherent_score), r.treatment, r.status]),
      headStyles: { fillColor: navy, textColor: white, fontSize: 9 },
      bodyStyles: { fontSize: 8, textColor: gray },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      margin: { left: margin, right: margin },
      columnStyles: { 0: { cellWidth: 80 } },
    });
  } else {
    doc.setFontSize(9);
    doc.setTextColor(...gray);
    doc.text("No risks recorded in the register.", margin, y);
  }

  const totalPages = doc.getNumberOfPages();
  for (let i = 2; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setTextColor(160, 160, 160);
    doc.text(`SME Security — TrustGRC | Page ${i} of ${totalPages} | BOARD CONFIDENTIAL`, cx, 290, { align: "center" });
  }

  doc.save(`board-report-${data.org.name.toLowerCase().replace(/\s+/g, "-")}-${new Date().toISOString().slice(0,10)}.pdf`);
}

// ── Full Audit Report (all controls + risks + tasks + incidents) ──

export async function generateFullAuditReport(data: FullReportData): Promise<void> {
  const { default: jsPDF } = await import("jspdf");
  await import("jspdf-autotable");

  const doc = new jsPDF({ orientation: "landscape" }) as JsPDFWithAutoTable;
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  const navy: [number, number, number] = [15, 23, 42];
  const blue: [number, number, number] = [59, 130, 246];
  const gray: [number, number, number] = [100, 116, 139];
  const white: [number, number, number] = [255, 255, 255];
  const cx = pageWidth / 2;

  // Cover
  doc.setFillColor(...navy);
  doc.rect(0, 0, pageWidth, 210, "F");
  doc.setTextColor(...white);
  doc.setFontSize(28);
  doc.text("Full Audit Report", margin, 70);
  doc.setFontSize(13);
  doc.setTextColor(180, 200, 255);
  doc.text(data.org.name, margin, 88);
  doc.setFontSize(10);
  doc.text(`Generated: ${data.generatedAt}`, margin, 100);
  doc.setFontSize(8);
  doc.setTextColor(150, 170, 200);
  doc.text("SME Security — TrustGRC | AUDIT USE ONLY", cx, 195, { align: "center" });

  // All Controls
  doc.addPage();
  addPageHeader(doc, "Controls Register", `${data.org.name} · ${data.generatedAt}`, pageWidth, margin);
  doc.autoTable({
    startY: 28,
    head: [["Code", "Title", "Framework", "Status", "Review Date", "Notes"]],
    body: data.controls.map((c) => [
      c.code,
      c.title,
      c.framework_instance_id,
      c.status.replace(/_/g, " "),
      c.review_date ? c.review_date.slice(0, 10) : "—",
      c.implementation_notes ? c.implementation_notes.slice(0, 60) : "—",
    ]),
    headStyles: { fillColor: navy, textColor: white, fontSize: 8 },
    bodyStyles: { fontSize: 7, textColor: gray },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    margin: { left: margin, right: margin },
    columnStyles: { 0: { cellWidth: 22 }, 1: { cellWidth: 70 }, 4: { cellWidth: 24 }, 5: { cellWidth: 55 } },
  });

  // All Risks
  if (data.risks.length > 0) {
    doc.addPage();
    addPageHeader(doc, "Risk Register", `${data.org.name} · ${data.generatedAt}`, pageWidth, margin);
    doc.autoTable({
      startY: 28,
      head: [["Title", "Category", "Likelihood", "Impact", "Score", "Treatment", "Status", "Owner"]],
      body: data.risks.map((r) => [
        r.title,
        r.category,
        String(r.likelihood),
        String(r.impact),
        String(r.inherent_score),
        r.treatment,
        r.status,
        r.owner_id ?? "—",
      ]),
      headStyles: { fillColor: navy, textColor: white, fontSize: 8 },
      bodyStyles: { fontSize: 7, textColor: gray },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      margin: { left: margin, right: margin },
      columnStyles: { 0: { cellWidth: 70 } },
    });
  }

  // All Tasks
  if (data.tasks.length > 0) {
    doc.addPage();
    addPageHeader(doc, "Task Register", `${data.org.name} · ${data.generatedAt}`, pageWidth, margin);
    doc.autoTable({
      startY: 28,
      head: [["Title", "Priority", "Status", "Assignee", "Due Date", "Completed"]],
      body: data.tasks.map((t) => [
        t.title,
        t.priority,
        t.status.replace(/_/g, " "),
        t.assignee_id ?? "—",
        t.due_date ? t.due_date.slice(0, 10) : "—",
        t.completed_at ? t.completed_at.slice(0, 10) : "—",
      ]),
      headStyles: { fillColor: navy, textColor: white, fontSize: 8 },
      bodyStyles: { fontSize: 7, textColor: gray },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      margin: { left: margin, right: margin },
      columnStyles: { 0: { cellWidth: 80 } },
    });
  }

  // All Incidents
  if (data.incidents.length > 0) {
    doc.addPage();
    addPageHeader(doc, "Incident Log", `${data.org.name} · ${data.generatedAt}`, pageWidth, margin);
    doc.autoTable({
      startY: 28,
      head: [["Title", "Severity", "Status", "Category", "Detected", "Resolved", "Notifiable"]],
      body: data.incidents.map((i) => [
        i.title,
        i.severity,
        i.status,
        i.category,
        i.detected_at.slice(0, 10),
        i.resolved_at ? i.resolved_at.slice(0, 10) : "—",
        i.notifiable ? "Yes" : "No",
      ]),
      headStyles: { fillColor: navy, textColor: white, fontSize: 8 },
      bodyStyles: { fontSize: 7, textColor: gray },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      margin: { left: margin, right: margin },
      columnStyles: { 0: { cellWidth: 70 } },
    });
  }

  const totalPages = doc.getNumberOfPages();
  for (let i = 2; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setTextColor(160, 160, 160);
    doc.text(`SME Security — TrustGRC | Page ${i} of ${totalPages} | AUDIT USE ONLY`, cx, 200, { align: "center" });
  }

  doc.save(`full-audit-report-${data.org.name.toLowerCase().replace(/\s+/g, "-")}-${new Date().toISOString().slice(0,10)}.pdf`);
}

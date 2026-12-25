"use client";

import type { Organisation, Policy } from "../types";

export async function generatePolicyPDF(
  policy: Policy,
  org: Organisation
): Promise<void> {
  const { default: jsPDF } = await import("jspdf");

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;

  const navy: [number, number, number] = [15, 23, 42];
  const blue: [number, number, number] = [59, 130, 246];
  const gray: [number, number, number] = [107, 114, 128];
  const white: [number, number, number] = [255, 255, 255];

  // ── Cover Page ───────────────────────────────────────────────────
  doc.setFillColor(...navy);
  doc.rect(0, 0, pageWidth, 297, "F");

  doc.setTextColor(...white);
  doc.setFontSize(28);
  const titleLines = doc.splitTextToSize(policy.title, contentWidth);
  doc.text(titleLines, margin, 80);

  doc.setFontSize(14);
  doc.setTextColor(180, 200, 255);
  doc.text(org.name, margin, 80 + titleLines.length * 12 + 10);

  doc.setFontSize(11);
  const details = [
    `Status: ${policy.status.charAt(0).toUpperCase() + policy.status.slice(1)}`,
    `Version: ${policy.version}`,
    `Last Updated: ${new Date(policy.updated_at).toLocaleDateString()}`,
  ];
  if (policy.approved_at) {
    details.push(
      `Approved: ${new Date(policy.approved_at).toLocaleDateString()}`
    );
  }

  let dy = 80 + titleLines.length * 12 + 30;
  for (const line of details) {
    doc.text(line, margin, dy);
    dy += 8;
  }

  doc.setFontSize(10);
  doc.setTextColor(150, 170, 200);
  doc.text("SME Security — TrustGRC", pageWidth / 2, 270, {
    align: "center",
  });

  // ── Content Pages ───────────────────────────────────────────────
  doc.addPage();
  doc.setTextColor(...navy);

  const lines = policy.content.split("\n");
  let y = 30;
  const lineHeight = 6;
  const pageHeight = doc.internal.pageSize.getHeight();
  const bottomMargin = 30;

  for (const line of lines) {
    const trimmed = line.trim();

    // Check for page break
    if (y > pageHeight - bottomMargin) {
      doc.addPage();
      y = 30;
    }

    // Heading detection
    if (trimmed.startsWith("### ")) {
      doc.setFontSize(12);
      doc.setTextColor(...navy);
      y += 4;
      doc.text(trimmed.replace("### ", ""), margin, y);
      y += lineHeight + 2;
    } else if (trimmed.startsWith("## ")) {
      doc.setFontSize(14);
      doc.setTextColor(...navy);
      y += 6;
      doc.text(trimmed.replace("## ", ""), margin, y);
      y += lineHeight + 4;
    } else if (trimmed.startsWith("# ")) {
      doc.setFontSize(18);
      doc.setTextColor(...navy);
      y += 8;
      doc.text(trimmed.replace("# ", ""), margin, y);
      y += lineHeight + 6;
      doc.setDrawColor(...blue);
      doc.setLineWidth(0.5);
      doc.line(margin, y, pageWidth - margin, y);
      y += 4;
    } else if (trimmed.startsWith("---")) {
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.3);
      y += 4;
      doc.line(margin, y, pageWidth - margin, y);
      y += 6;
    } else if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      doc.setFontSize(10);
      doc.setTextColor(...gray);
      const bulletText = trimmed.replace(/^[-*]\s/, "");
      const wrapped = doc.splitTextToSize(`• ${bulletText}`, contentWidth - 5);
      for (const wLine of wrapped) {
        if (y > pageHeight - bottomMargin) {
          doc.addPage();
          y = 30;
        }
        doc.text(wLine, margin + 5, y);
        y += lineHeight;
      }
    } else if (trimmed === "") {
      y += lineHeight / 2;
    } else {
      // Normal paragraph text — strip bold/italic markers for PDF
      const cleanText = trimmed
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .replace(/\*(.*?)\*/g, "$1");
      doc.setFontSize(10);
      doc.setTextColor(...gray);
      const wrapped = doc.splitTextToSize(cleanText, contentWidth);
      for (const wLine of wrapped) {
        if (y > pageHeight - bottomMargin) {
          doc.addPage();
          y = 30;
        }
        doc.text(wLine, margin, y);
        y += lineHeight;
      }
    }
  }

  // ── Footer on all pages ─────────────────────────────────────────
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(160, 160, 160);
    doc.text(
      `${policy.title} | v${policy.version} | Page ${i} of ${totalPages}`,
      pageWidth / 2,
      290,
      { align: "center" }
    );
  }

  // ── Download ────────────────────────────────────────────────────
  doc.save(
    `${policy.title.toLowerCase().replace(/\s+/g, "-")}-v${policy.version}.pdf`
  );
}

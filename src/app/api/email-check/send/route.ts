import { NextRequest, NextResponse } from "next/server";
import {
  LIMIT_MESSAGE,
  formError,
  isFormLimited,
  isValidEmail,
  readJsonObject,
  text,
} from "@/lib/form-utils";
import { escapeHtml, getResend, sendEmail } from "@/lib/resend";
import { checkEmailSecurity, type EmailSecurityResults } from "@/lib/tools/email-checker";
import { normaliseDomain } from "@/lib/tools/scan-utils";

const NOT_SENT = "Sorry, we couldn't email your results. Please try again later.";

/** Emails a copy of the email security results. Does not subscribe anyone. */
export async function POST(request: NextRequest) {
  const body = await readJsonObject(request);
  if (!body) return formError("Invalid request.", 400);

  const email = text(body.email);
  if (!isValidEmail(email)) return formError("Please provide a valid email address.", 400);

  let domain: string;
  try {
    domain = normaliseDomain(text(body.domain));
  } catch {
    return formError("Please provide a valid domain.", 400);
  }

  if (!getResend()) {
    console.error("[Email results] RESEND_API_KEY is not set, so results can't be emailed.");
    return formError(NOT_SENT, 503);
  }
  if (isFormLimited(request, "results", email)) return formError(LIMIT_MESSAGE, 429);

  try {
    // Run the check again here, so visitors can't put their own text in our email
    const results = await checkEmailSecurity(domain);
    const sent = await sendEmail({
      to: email,
      subject: `Email security results for ${domain}: grade ${results.overallGrade}`,
      html: resultsHtml(results),
    });
    if (!sent) return formError(NOT_SENT, 502);
    return NextResponse.json({ message: "Results sent." });
  } catch (err) {
    console.error("[Email results] Failed:", err);
    return formError(NOT_SENT, 502);
  }
}

function resultsHtml(r: EmailSecurityResults): string {
  const checks: { name: string; ok: boolean; result: string; advice?: string }[] = [
    {
      name: "SPF",
      ok: r.spf.found && r.spf.strict,
      result: !r.spf.found ? "Not found" : r.spf.strict ? "Set up" : "Set up, but not strict",
      advice: !r.spf.found
        ? "Add an SPF record listing the services that send email for you."
        : r.spf.strict
          ? undefined
          : "Once every legitimate sender is listed, end the record with -all.",
    },
    {
      name: "DKIM",
      ok: r.dkim.found,
      result: r.dkim.found ? "Found" : "Not found under common names",
      advice: r.dkim.found
        ? undefined
        : "Turn on DKIM signing with your email provider. If it is already on, it may use a name we don't check.",
    },
    {
      name: "DMARC",
      ok: r.dmarc.policy === "reject" || r.dmarc.policy === "quarantine",
      result: r.dmarc.found ? `Policy: ${r.dmarc.policy ?? "not set"}` : "Not found",
      advice: !r.dmarc.found
        ? "Add a DMARC record, starting with p=none and a reporting address."
        : r.dmarc.policy === "reject"
          ? undefined
          : r.dmarc.policy === "quarantine"
            ? "Consider moving to p=reject for the strongest protection."
            : "Review your DMARC reports, then move to p=quarantine or p=reject.",
    },
    {
      name: "MX",
      ok: r.mx.found,
      result: r.mx.found ? "Set up" : "Not found",
      advice: r.mx.found ? undefined : "Add MX records if this domain should receive email.",
    },
  ];

  const rows = checks
    .map(
      (c) => `<tr>
        <td style="padding: 12px 0; border-top: 1px solid #e2e8f0; font-weight: 600; color: #0F172A; vertical-align: top; width: 80px;">${c.name}</td>
        <td style="padding: 12px 0; border-top: 1px solid #e2e8f0; color: #334155;">
          <span style="color: ${c.ok ? "#059669" : "#b45309"}; font-weight: 600;">${escapeHtml(c.result)}</span>
          ${c.advice ? `<br>${escapeHtml(c.advice)}` : ""}
        </td>
      </tr>`
    )
    .join("");

  return `<!DOCTYPE html><html><body style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; background: #f8fafc; margin: 0; padding: 40px 16px;">
  <div style="max-width: 560px; margin: 0 auto; background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; padding: 32px;">
    <h1 style="color: #0F172A; font-size: 20px; margin: 0 0 8px;">Email security results for ${escapeHtml(r.domain)}</h1>
    <p style="color: #334155; font-size: 15px; margin: 0 0 20px;">Overall grade: <strong>${r.overallGrade}</strong></p>
    <table style="width: 100%; border-collapse: collapse; font-size: 14px; line-height: 1.5;">${rows}</table>
    <p style="color: #64748b; font-size: 12px; margin: 24px 0 0;">
      Sent because someone entered this address in the SME Security email checker. You haven't been subscribed to anything.
    </p>
  </div>
</body></html>`;
}

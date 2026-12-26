import { NextRequest, NextResponse } from "next/server";
import {
  LIMIT_MESSAGE,
  formError,
  isFormLimited,
  isValidEmail,
  readJsonObject,
  text,
} from "@/lib/form-utils";
import { NOTIFY_EMAIL, escapeHtml, getResend, sendEmail } from "@/lib/resend";

const NOT_SENT =
  "Sorry, we couldn't send your message. It's still in the form, so please try again later.";

export async function POST(request: NextRequest) {
  const body = await readJsonObject(request);
  if (!body) return formError("Invalid request.", 400);

  const data = {
    name: text(body.name),
    email: text(body.email),
    companyName: text(body.companyName) || "Not provided",
    companySize: text(body.companySize) || "Not provided",
    serviceInterest: text(body.serviceInterest) || "Not provided",
    message: text(body.message),
  };

  const errors: string[] = [];
  if (!data.name) errors.push("Name is required.");
  if (!data.email) errors.push("Email is required.");
  else if (!isValidEmail(data.email)) errors.push("Please provide a valid email address.");
  if (!data.message) errors.push("Message is required.");
  if (data.message.length > 5_000) errors.push("Please keep your message under 5,000 characters.");
  if ([data.name, data.companyName, data.companySize, data.serviceInterest].some((v) => v.length > 200)) {
    errors.push("Please shorten your name or company details.");
  }
  if (errors.length > 0) return formError(errors.join(" "), 400);

  if (!getResend()) {
    console.error("[Contact Form] RESEND_API_KEY is not set, so enquiries can't be delivered.");
    return formError(NOT_SENT, 503);
  }
  if (isFormLimited(request, "contact", data.email)) return formError(LIMIT_MESSAGE, 429);

  const delivered = await sendEmail({
    fromName: "SME Security Contact",
    to: NOTIFY_EMAIL,
    replyTo: data.email,
    subject: `New enquiry from ${data.name} — ${data.serviceInterest}`,
    html: notifyEmailHtml(data),
  });
  if (!delivered) return formError(NOT_SENT, 502);

  // The enquiry has arrived, so a failed courtesy reply is only logged
  await sendEmail({
    to: data.email,
    subject: "We received your message — SME Security",
    html: autoReplyHtml(),
  });

  return NextResponse.json({
    message: "Your message has been sent. We'll be in touch within one business day.",
  });
}

function notifyEmailHtml(d: { name: string; email: string; companyName: string; companySize: string; serviceInterest: string; message: string }): string {
  return `<!DOCTYPE html><html><body style="font-family: sans-serif; padding: 32px; background: #f8fafc;">
  <div style="max-width: 600px; margin: 0 auto; background: #fff; border-radius: 10px; padding: 32px; border: 1px solid #e2e8f0;">
    <h2 style="color: #0F3D33; margin: 0 0 20px;">New Contact Enquiry</h2>
    <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #334155;">
      <tr><td style="padding: 8px 0; color: #64748b; width: 140px;">Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(d.name)}</td></tr>
      <tr><td style="padding: 8px 0; color: #64748b;">Email</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(d.email)}" style="color: #0B6B57;">${escapeHtml(d.email)}</a></td></tr>
      <tr><td style="padding: 8px 0; color: #64748b;">Company</td><td style="padding: 8px 0;">${escapeHtml(d.companyName)}</td></tr>
      <tr><td style="padding: 8px 0; color: #64748b;">Size</td><td style="padding: 8px 0;">${escapeHtml(d.companySize)}</td></tr>
      <tr><td style="padding: 8px 0; color: #64748b;">Interest</td><td style="padding: 8px 0;">${escapeHtml(d.serviceInterest)}</td></tr>
    </table>
    <div style="margin-top: 20px; padding: 16px; background: #f8fafc; border-radius: 8px;">
      <p style="color: #64748b; font-size: 13px; margin: 0 0 8px; font-weight: 600;">MESSAGE</p>
      <p style="color: #0F3D33; font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${escapeHtml(d.message)}</p>
    </div>
    <p style="color: #94a3b8; font-size: 12px; margin-top: 24px;">Received ${new Date().toLocaleString("en-AU", { timeZone: "Australia/Sydney" })} Sydney time</p>
  </div>
</body></html>`;
}

// Leaves out the visitor's name: anyone could type a link there and have us email it to a stranger
function autoReplyHtml(): string {
  return `<!DOCTYPE html><html><body style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; background: #f8fafc; margin: 0; padding: 40px 0;">
  <div style="max-width: 560px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
    <div style="background: #0F3D33; padding: 28px 40px;">
      <p style="color: #FFB31A; font-size: 20px; font-weight: 700; margin: 0;">🛡️ SME<span style="color: #fff;">Security</span></p>
    </div>
    <div style="padding: 36px 40px;">
      <h1 style="color: #0F3D33; font-size: 20px; font-weight: 700; margin: 0 0 12px;">Thanks for getting in touch</h1>
      <p style="color: #64748b; font-size: 15px; line-height: 1.6; margin: 0 0 16px;">
        We've received your message and will respond within one business day (usually much sooner).
      </p>
      <p style="color: #64748b; font-size: 15px; line-height: 1.6; margin: 0 0 28px;">
        While you wait, check out our free security tools — they can give you an immediate picture of your current cyber posture.
      </p>
      <a href="https://smesecurity.com/tools" style="display: inline-block; background: #0B6B57; color: #fff; font-size: 14px; font-weight: 600; padding: 12px 24px; border-radius: 8px; text-decoration: none;">
        → Explore Free Tools
      </a>
    </div>
    <div style="padding: 20px 40px; border-top: 1px solid #e2e8f0; text-align: center;">
      <p style="color: #94a3b8; font-size: 12px; margin: 0;">
        © ${new Date().getFullYear()} SME Security · <a href="https://smesecurity.com" style="color: #94a3b8;">smesecurity.com</a>
      </p>
    </div>
  </div>
</body></html>`;
}

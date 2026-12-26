import { Resend } from "resend";

// Shared Resend client — instantiated lazily so missing key doesn't crash at build time
let _resend: Resend | null = null;

export function getResend(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY);
  return _resend;
}

export const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ?? "hello@smesecurity.com";
export const NOTIFY_EMAIL =
  process.env.NOTIFY_EMAIL ?? "hello@smesecurity.com";
export const AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID ?? "";

interface OutgoingEmail {
  fromName?: string;
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
}

/**
 * Sends one email and reports whether Resend accepted it. The SDK returns
 * errors instead of throwing, so the result must always be checked.
 */
export async function sendEmail(email: OutgoingEmail): Promise<boolean> {
  const resend = getResend();
  if (!resend) return false;
  try {
    const { error } = await resend.emails.send({
      from: `${email.fromName ?? "SME Security"} <${FROM_EMAIL}>`,
      to: email.to,
      replyTo: email.replyTo ?? NOTIFY_EMAIL,
      subject: email.subject.replace(/[\r\n]+/g, " "),
      html: email.html,
    });
    if (error) console.error("[Email] Not sent:", error);
    return !error;
  } catch (err) {
    console.error("[Email] Not sent:", err);
    return false;
  }
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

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

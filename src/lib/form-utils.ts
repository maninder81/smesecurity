/** Shared validation and usage limits for the public forms. */

import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/tools/scan-utils";

const EMAIL_PATTERN = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/;

/** Reads a JSON object body, or null if it isn't one. */
export async function readJsonObject(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await request.json();
    return body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

/** Trimmed text, or an empty string for anything that isn't text. */
export function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && EMAIL_PATTERN.test(email);
}

export function formError(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

/**
 * Hourly limits per visitor and per recipient. The second stops the forms being
 * used to flood someone else's inbox from many addresses.
 */
export function isFormLimited(
  request: Request,
  form: string,
  recipient: string,
  maxPerVisitor = 5,
  maxPerRecipient = 3
): boolean {
  return (
    !checkRateLimit(`${form}:ip:${getClientIp(request)}`, maxPerVisitor) ||
    !checkRateLimit(`form:to:${recipient.toLowerCase()}`, maxPerRecipient)
  );
}

export const LIMIT_MESSAGE = "You've sent several requests recently. Please try again in an hour.";

import { NextRequest, NextResponse } from "next/server";
import {
  LIMIT_MESSAGE,
  formError,
  isFormLimited,
  isValidEmail,
  readJsonObject,
  text,
} from "@/lib/form-utils";
import { AUDIENCE_ID, getResend, sendEmail } from "@/lib/resend";

const NOT_SUBSCRIBED = "Sorry, we couldn't sign you up just now. Please try again later.";

export async function POST(request: NextRequest) {
  const body = await readJsonObject(request);
  if (!body) return formError("Invalid request.", 400);

  const email = text(body.email).toLowerCase();
  if (!email) return formError("Email address is required.", 400);
  if (!isValidEmail(email)) return formError("Please provide a valid email address.", 400);

  const resend = getResend();
  if (!resend || !AUDIENCE_ID) {
    console.error("[Newsletter] RESEND_API_KEY and RESEND_AUDIENCE_ID must be set to accept sign-ups.");
    return formError(NOT_SUBSCRIBED, 503);
  }
  if (isFormLimited(request, "subscribe", email)) return formError(LIMIT_MESSAGE, 429);

  try {
    const contact = { email, audienceId: AUDIENCE_ID, unsubscribed: false };
    const existing = await resend.contacts.get({ email, audienceId: AUDIENCE_ID });
    const alreadyActive = existing.data && !existing.data.unsubscribed;

    if (!alreadyActive) {
      const saved = existing.data
        ? await resend.contacts.update(contact)
        : await resend.contacts.create(contact);
      if (saved.error) {
        console.error("[Newsletter] Sign-up not saved:", saved.error);
        return formError(NOT_SUBSCRIBED, 502);
      }

      // They are on the list now, so a failed welcome email is only logged
      await sendEmail({
        to: email,
        subject: "Welcome to SME Security — you're in 🔐",
        html: welcomeEmailHtml(),
      });
    }

    return NextResponse.json({ message: "You're subscribed!" });
  } catch (err) {
    console.error("[Newsletter] Sign-up failed:", err);
    return formError(NOT_SUBSCRIBED, 502);
  }
}

function welcomeEmailHtml(): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; margin: 0; padding: 40px 0;">
  <div style="max-width: 560px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">

    <!-- Header -->
    <div style="background: #0F3D33; padding: 32px 40px; text-align: center;">
      <p style="color: #FFB31A; font-size: 22px; font-weight: 700; margin: 0;">
        🛡️ SME<span style="color: #fff;">Security</span>
      </p>
    </div>

    <!-- Body -->
    <div style="padding: 40px;">
      <h1 style="color: #0F3D33; font-size: 22px; font-weight: 700; margin: 0 0 12px;">
        You're in — welcome aboard.
      </h1>
      <p style="color: #64748b; font-size: 15px; line-height: 1.6; margin: 0 0 20px;">
        Thanks for joining the SME Security community. You'll receive weekly cyber threat alerts,
        practical security tips, and compliance guides — all written for small and medium businesses
        without a security team.
      </p>

      <p style="color: #64748b; font-size: 15px; line-height: 1.6; margin: 0 0 28px;">
        In the meantime, try one of our <strong>14 free security tools</strong> to check your business's current cyber posture:
      </p>

      <a href="https://smesecurity.com/tools"
         style="display: inline-block; background: #0B6B57; color: #fff; font-size: 14px; font-weight: 600; padding: 12px 24px; border-radius: 8px; text-decoration: none;">
        → Run a Free Security Check
      </a>
    </div>

    <!-- What to expect -->
    <div style="background: #f8fafc; padding: 28px 40px; border-top: 1px solid #e2e8f0;">
      <p style="color: #0F3D33; font-size: 14px; font-weight: 600; margin: 0 0 12px;">What you'll receive:</p>
      <ul style="color: #64748b; font-size: 14px; line-height: 1.8; margin: 0; padding-left: 20px;">
        <li>Weekly threat alerts relevant to your industry</li>
        <li>Practical guides (no jargon)</li>
        <li>New free tools and templates as we release them</li>
        <li>Compliance updates for AU, NZ, UK, and US SMEs</li>
      </ul>
    </div>

    <!-- Footer -->
    <div style="padding: 24px 40px; text-align: center; border-top: 1px solid #e2e8f0;">
      <p style="color: #94a3b8; font-size: 12px; margin: 0;">
        © ${new Date().getFullYear()} SME Security ·
        <a href="https://smesecurity.com/privacy" style="color: #94a3b8;">Privacy Policy</a> ·
        To unsubscribe, reply to this email
      </p>
    </div>
  </div>
</body>
</html>`;
}

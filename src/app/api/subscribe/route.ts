import { NextRequest, NextResponse } from "next/server";
import { getResend, FROM_EMAIL, AUDIENCE_ID } from "@/lib/resend";

export async function POST(request: NextRequest) {
  try {
    const body: { email?: string; source?: string } = await request.json();

    if (!body.email?.trim()) {
      return NextResponse.json({ error: "Email address is required." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email.trim())) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }

    const email = body.email.trim().toLowerCase();
    const source = body.source ?? "newsletter";
    const resend = getResend();

    if (resend) {
      // Add to audience
      if (AUDIENCE_ID) {
        await resend.contacts.create({
          email,
          audienceId: AUDIENCE_ID,
          unsubscribed: false,
        }).catch(() => {
          // Contact may already exist — not an error
        });
      }

      // Send welcome email
      await resend.emails.send({
        from: `SME Security <${FROM_EMAIL}>`,
        to: email,
        subject: "Welcome to SME Security — you're in 🔐",
        html: welcomeEmailHtml(source),
      });
    }

    console.log("[Newsletter] New subscriber:", { email, source, ts: new Date().toISOString() });

    return NextResponse.json(
      { message: "Successfully subscribed! Check your inbox for a welcome email." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

function welcomeEmailHtml(source: string): string {
  const isResource = source.startsWith("resource:");
  const resourceName = isResource ? source.replace("resource:", "").replace(/-/g, " ").replace(".pdf", "") : "";

  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; margin: 0; padding: 40px 0;">
  <div style="max-width: 560px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">

    <!-- Header -->
    <div style="background: #0F172A; padding: 32px 40px; text-align: center;">
      <p style="color: #3B82F6; font-size: 22px; font-weight: 700; margin: 0;">
        🛡️ SME<span style="color: #fff;">Security</span>
      </p>
    </div>

    <!-- Body -->
    <div style="padding: 40px;">
      <h1 style="color: #0F172A; font-size: 22px; font-weight: 700; margin: 0 0 12px;">
        You're in — welcome aboard.
      </h1>
      <p style="color: #64748b; font-size: 15px; line-height: 1.6; margin: 0 0 20px;">
        Thanks for joining the SME Security community. You'll receive weekly cyber threat alerts,
        practical security tips, and compliance guides — all written for small and medium businesses
        without a security team.
      </p>

      ${isResource ? `
      <div style="background: #eff6ff; border-left: 4px solid #3B82F6; border-radius: 4px; padding: 16px 20px; margin: 24px 0;">
        <p style="color: #1d4ed8; font-size: 14px; font-weight: 600; margin: 0 0 4px; text-transform: capitalize;">
          Your requested resource: ${resourceName}
        </p>
        <p style="color: #64748b; font-size: 13px; margin: 0;">
          We're finalising the PDF — you'll receive a second email with your direct download link within 24 hours.
        </p>
      </div>
      ` : ""}

      <p style="color: #64748b; font-size: 15px; line-height: 1.6; margin: 0 0 28px;">
        In the meantime, try one of our <strong>14 free security tools</strong> to check your business's current cyber posture:
      </p>

      <a href="https://smesecurity.com/tools"
         style="display: inline-block; background: #3B82F6; color: #fff; font-size: 14px; font-weight: 600; padding: 12px 24px; border-radius: 8px; text-decoration: none;">
        → Run a Free Security Check
      </a>
    </div>

    <!-- What to expect -->
    <div style="background: #f8fafc; padding: 28px 40px; border-top: 1px solid #e2e8f0;">
      <p style="color: #0F172A; font-size: 14px; font-weight: 600; margin: 0 0 12px;">What you'll receive:</p>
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
        <a href="https://smesecurity.com/unsubscribe" style="color: #94a3b8;">Unsubscribe</a>
      </p>
    </div>
  </div>
</body>
</html>`;
}

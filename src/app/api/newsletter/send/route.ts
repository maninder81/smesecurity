import { NextRequest, NextResponse } from "next/server";
import { getResend, FROM_EMAIL, AUDIENCE_ID } from "@/lib/resend";

export async function POST(request: NextRequest) {
  // Simple admin key auth
  const adminKey = request.headers.get("x-admin-key");
  if (!adminKey || adminKey !== process.env.NEWSLETTER_ADMIN_KEY) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  try {
    const body: { subject: string; previewText: string; html: string } = await request.json();

    if (!body.subject?.trim() || !body.html?.trim()) {
      return NextResponse.json({ error: "Subject and body are required." }, { status: 400 });
    }

    const resend = getResend();
    if (!resend) {
      return NextResponse.json({ error: "Email service not configured. Add RESEND_API_KEY to environment variables." }, { status: 503 });
    }

    if (!AUDIENCE_ID) {
      return NextResponse.json({ error: "RESEND_AUDIENCE_ID not configured." }, { status: 503 });
    }

    // Send broadcast to entire audience
    const result = await resend.broadcasts.create({
      audienceId: AUDIENCE_ID,
      from: `SME Security <${FROM_EMAIL}>`,
      subject: body.subject.trim(),
      html: wrapInTemplate(body.subject.trim(), body.previewText?.trim() ?? "", body.html.trim()),
    });

    if (result.error) {
      console.error("[Newsletter] Broadcast not created:", result.error);
      return NextResponse.json({ error: `Newsletter not sent: ${result.error.message}` }, { status: 502 });
    }

    const sent = await resend.broadcasts.send(result.data.id);
    if (sent.error) {
      console.error("[Newsletter] Broadcast not sent:", sent.error);
      return NextResponse.json(
        { error: `Newsletter saved as a draft in Resend but not sent: ${sent.error.message}` },
        { status: 502 }
      );
    }

    console.log("[Newsletter] Broadcast sent:", { subject: body.subject, id: result.data?.id });

    return NextResponse.json({ message: "Newsletter sent successfully.", id: result.data?.id }, { status: 200 });
  } catch (err) {
    console.error("[Newsletter] Send error:", err);
    return NextResponse.json({ error: "Failed to send newsletter. Check server logs." }, { status: 500 });
  }
}

// GET — fetch audience stats
export async function GET(request: NextRequest) {
  const adminKey = request.headers.get("x-admin-key");
  if (!adminKey || adminKey !== process.env.NEWSLETTER_ADMIN_KEY) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  const resend = getResend();
  if (!resend || !AUDIENCE_ID) {
    return NextResponse.json({ subscribers: 0, configured: false });
  }

  try {
    const contacts = await resend.contacts.list({ audienceId: AUDIENCE_ID });
    const active = (contacts.data?.data ?? []).filter((c: { unsubscribed: boolean }) => !c.unsubscribed);
    return NextResponse.json({ subscribers: active.length, configured: true });
  } catch {
    return NextResponse.json({ subscribers: 0, configured: true });
  }
}

function wrapInTemplate(subject: string, preview: string, innerHtml: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
  ${preview ? `<span style="display:none;max-height:0;overflow:hidden;">${preview}&nbsp;&zwnj;&nbsp;&zwnj;</span>` : ""}
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; margin: 0; padding: 40px 16px;">
  <div style="max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 4px rgba(0,0,0,0.08);">

    <!-- Header -->
    <div style="background: #0F172A; padding: 24px 40px; display: flex; align-items: center; justify-content: space-between;">
      <p style="color: #3B82F6; font-size: 20px; font-weight: 700; margin: 0;">🛡️ SME<span style="color: #fff;">Security</span></p>
      <p style="color: #64748b; font-size: 12px; margin: 0;">${new Date().toLocaleDateString("en-AU", { month: "long", year: "numeric" })}</p>
    </div>

    <!-- Content -->
    <div style="padding: 36px 40px;">
      ${innerHtml}
    </div>

    <!-- Footer -->
    <div style="background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 24px 40px; text-align: center;">
      <p style="color: #64748b; font-size: 13px; margin: 0 0 8px;">
        <a href="https://smesecurity.com" style="color: #3B82F6; text-decoration: none;">smesecurity.com</a>
        &nbsp;·&nbsp;
        <a href="https://smesecurity.com/tools" style="color: #64748b; text-decoration: none;">Free Tools</a>
        &nbsp;·&nbsp;
        <a href="https://smesecurity.com/news" style="color: #64748b; text-decoration: none;">News</a>
      </p>
      <p style="color: #94a3b8; font-size: 11px; margin: 0;">
        © ${new Date().getFullYear()} SME Security. You're receiving this because you subscribed at smesecurity.com.
        <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color: #94a3b8;">Unsubscribe</a>
      </p>
    </div>
  </div>
</body>
</html>`;
}

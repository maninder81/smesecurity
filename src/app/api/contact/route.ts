import { NextRequest, NextResponse } from "next/server";
import { getResend, FROM_EMAIL, NOTIFY_EMAIL } from "@/lib/resend";

interface ContactFormData {
  name: string;
  email: string;
  companyName?: string;
  companySize?: string;
  serviceInterest?: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();

    const errors: string[] = [];
    if (!body.name?.trim()) errors.push("Name is required.");
    if (!body.email?.trim()) errors.push("Email is required.");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) errors.push("Please provide a valid email address.");
    if (!body.message?.trim()) errors.push("Message is required.");

    if (errors.length > 0) {
      return NextResponse.json({ error: errors.join(" ") }, { status: 400 });
    }

    const data = {
      name: body.name.trim(),
      email: body.email.trim(),
      companyName: body.companyName?.trim() || "Not provided",
      companySize: body.companySize || "Not provided",
      serviceInterest: body.serviceInterest || "Not provided",
      message: body.message.trim(),
    };

    console.log("[Contact Form]", { ...data, ts: new Date().toISOString() });

    const resend = getResend();
    if (resend) {
      // Notify the team
      await resend.emails.send({
        from: `SME Security Contact <${FROM_EMAIL}>`,
        to: NOTIFY_EMAIL,
        replyTo: data.email,
        subject: `New enquiry from ${data.name} — ${data.serviceInterest}`,
        html: notifyEmailHtml(data),
      });

      // Auto-reply to the sender
      await resend.emails.send({
        from: `SME Security <${FROM_EMAIL}>`,
        to: data.email,
        subject: "We received your message — SME Security",
        html: autoReplyHtml(data.name),
      });
    }

    return NextResponse.json(
      { message: "Your message has been received. We'll be in touch within one business day." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again or email hello@smesecurity.com." },
      { status: 500 }
    );
  }
}

function notifyEmailHtml(d: { name: string; email: string; companyName: string; companySize: string; serviceInterest: string; message: string }): string {
  return `<!DOCTYPE html><html><body style="font-family: sans-serif; padding: 32px; background: #f8fafc;">
  <div style="max-width: 600px; margin: 0 auto; background: #fff; border-radius: 10px; padding: 32px; border: 1px solid #e2e8f0;">
    <h2 style="color: #0F172A; margin: 0 0 20px;">New Contact Enquiry</h2>
    <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #334155;">
      <tr><td style="padding: 8px 0; color: #64748b; width: 140px;">Name</td><td style="padding: 8px 0; font-weight: 600;">${d.name}</td></tr>
      <tr><td style="padding: 8px 0; color: #64748b;">Email</td><td style="padding: 8px 0;"><a href="mailto:${d.email}" style="color: #3B82F6;">${d.email}</a></td></tr>
      <tr><td style="padding: 8px 0; color: #64748b;">Company</td><td style="padding: 8px 0;">${d.companyName}</td></tr>
      <tr><td style="padding: 8px 0; color: #64748b;">Size</td><td style="padding: 8px 0;">${d.companySize}</td></tr>
      <tr><td style="padding: 8px 0; color: #64748b;">Interest</td><td style="padding: 8px 0;">${d.serviceInterest}</td></tr>
    </table>
    <div style="margin-top: 20px; padding: 16px; background: #f8fafc; border-radius: 8px;">
      <p style="color: #64748b; font-size: 13px; margin: 0 0 8px; font-weight: 600;">MESSAGE</p>
      <p style="color: #0F172A; font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${d.message}</p>
    </div>
    <p style="color: #94a3b8; font-size: 12px; margin-top: 24px;">Received ${new Date().toLocaleString("en-AU", { timeZone: "Australia/Sydney" })} AEST</p>
  </div>
</body></html>`;
}

function autoReplyHtml(name: string): string {
  return `<!DOCTYPE html><html><body style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; background: #f8fafc; margin: 0; padding: 40px 0;">
  <div style="max-width: 560px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
    <div style="background: #0F172A; padding: 28px 40px;">
      <p style="color: #3B82F6; font-size: 20px; font-weight: 700; margin: 0;">🛡️ SME<span style="color: #fff;">Security</span></p>
    </div>
    <div style="padding: 36px 40px;">
      <h1 style="color: #0F172A; font-size: 20px; font-weight: 700; margin: 0 0 12px;">Thanks, ${name}!</h1>
      <p style="color: #64748b; font-size: 15px; line-height: 1.6; margin: 0 0 16px;">
        We've received your message and will respond within one business day (usually much sooner).
      </p>
      <p style="color: #64748b; font-size: 15px; line-height: 1.6; margin: 0 0 28px;">
        While you wait, check out our free security tools — they can give you an immediate picture of your current cyber posture.
      </p>
      <a href="https://smesecurity.com/tools" style="display: inline-block; background: #3B82F6; color: #fff; font-size: 14px; font-weight: 600; padding: 12px 24px; border-radius: 8px; text-decoration: none;">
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

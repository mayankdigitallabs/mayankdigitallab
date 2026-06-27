import { NextRequest, NextResponse } from "next/server";
import { transporter } from "@/lib/mailer";

const TO = process.env.GMAIL_USER ?? "";

export async function POST(req: NextRequest) {
  const { name, email } = await req.json();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.error("[NEWSLETTER] Missing GMAIL_USER or GMAIL_APP_PASSWORD env vars");
    return NextResponse.json({ error: "Email not configured on server." }, { status: 500 });
  }

  const subscribedAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  try {
    const info = await transporter.sendMail({
      from: `"Mayank Digital Labs Website" <${TO}>`,
      to: TO,
      subject: `📧 New Subscriber: ${name || "Unknown"} (${email})`,
      html: `
        <div style="font-family:sans-serif;max-width:500px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden">
          <div style="background:#1a1208;padding:24px 32px">
            <h1 style="color:#d4820a;margin:0;font-size:20px">New Newsletter Subscriber</h1>
            <p style="color:#9ca3af;margin:4px 0 0;font-size:13px">${subscribedAt} IST</p>
          </div>
          <div style="padding:32px;background:#fff;font-size:14px">
            <table style="width:100%;border-collapse:collapse">
              <tr><td style="padding:8px 0;color:#64748b;width:80px">Name</td><td style="padding:8px 0;color:#1e293b;font-weight:600">${name || "-"}</td></tr>
              <tr><td style="padding:8px 0;color:#64748b">Email</td><td style="padding:8px 0"><a href="mailto:${email}" style="color:#d4820a">${email}</a></td></tr>
            </table>
          </div>
        </div>
      `,
    });
    console.log(`[NEWSLETTER] Email sent to ${TO} | messageId=${info.messageId} | accepted=${info.accepted?.length ?? 0} | rejected=${info.rejected?.length ?? 0}`);
  } catch (err) {
    console.error("[NEWSLETTER] Email send failed:", err);
    return NextResponse.json({ error: "Failed to send. Please try again or contact us directly." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

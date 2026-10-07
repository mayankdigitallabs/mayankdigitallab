import { NextRequest, NextResponse } from "next/server";
import { transporter } from "@/lib/mailer";

const TO = process.env.GMAIL_USER ?? "";

function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Backup copy of every lead, stored via Supabase's REST API (no extra dependency).
// Needs SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY; skipped if either is missing.
async function saveLead(lead: Record<string, unknown>): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/leads`, {
      method: "POST",
      headers: {
        apikey: key,
        // New sb_secret_ keys go in apikey only; legacy JWT service_role keys also need Bearer.
        ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("[CONTACT] Supabase save failed:", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("[CONTACT] Supabase save error:", err);
    return false;
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const required = ["fullName", "businessName", "email", "phone", "budget"];
  for (const field of required) {
    if (!body[field]?.toString().trim()) {
      return NextResponse.json({ error: `${field} is required.` }, { status: 400 });
    }
  }

  const emailConfigured = Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
  if (!emailConfigured) console.error("[CONTACT] Missing GMAIL_USER or GMAIL_APP_PASSWORD env vars");

  const raw = body;
  const fullName = esc(raw.fullName);
  const businessName = esc(raw.businessName);
  const email = esc(raw.email);
  const phone = esc(raw.phone);
  const website = esc(raw.website);
  const budget = esc(raw.budget);
  const services = Array.isArray(raw.services) ? raw.services.map(esc).join(", ") : esc(raw.services);
  const message = esc(raw.message);
  const submittedAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  // Save first so the lead survives even if the mail provider is down.
  const saved = await saveLead({
    full_name: String(raw.fullName ?? ""),
    business_name: String(raw.businessName ?? ""),
    email: String(raw.email ?? ""),
    phone: String(raw.phone ?? ""),
    website: raw.website ? String(raw.website) : null,
    budget: String(raw.budget ?? ""),
    services: Array.isArray(raw.services) ? raw.services.map(String) : raw.services ? [String(raw.services)] : [],
    message: raw.message ? String(raw.message) : null,
    source: req.headers.get("referer") ?? null,
  });

  let emailed = false;
  try {
    if (!emailConfigured) throw new Error("email not configured");
    const info = await transporter.sendMail({
      from: `"Mayank Digital Labs Website" <${TO}>`,
      to: TO,
      replyTo: String(raw.email),
      subject: `🔔 New Lead: ${String(raw.fullName).replace(/[\r\n]+/g, " ")} from ${String(raw.businessName).replace(/[\r\n]+/g, " ")}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden">
          <div style="background:#1a1208;padding:24px 32px">
            <h1 style="color:#d4820a;margin:0;font-size:20px">New Lead from Website</h1>
            <p style="color:#9ca3af;margin:4px 0 0;font-size:13px">${submittedAt} IST</p>
          </div>
          <div style="padding:32px;background:#fff">
            <table style="width:100%;border-collapse:collapse;font-size:14px">
              <tr><td style="padding:8px 0;color:#64748b;width:140px">Name</td><td style="padding:8px 0;color:#1e293b;font-weight:600">${fullName}</td></tr>
              <tr><td style="padding:8px 0;color:#64748b">Business</td><td style="padding:8px 0;color:#1e293b;font-weight:600">${businessName}</td></tr>
              <tr><td style="padding:8px 0;color:#64748b">Email</td><td style="padding:8px 0"><a href="mailto:${email}" style="color:#d4820a">${email}</a></td></tr>
              <tr><td style="padding:8px 0;color:#64748b">Phone</td><td style="padding:8px 0;color:#1e293b"><a href="tel:${phone}" style="color:#d4820a">${phone}</a></td></tr>
              <tr><td style="padding:8px 0;color:#64748b">Website</td><td style="padding:8px 0;color:#1e293b">${website || "-"}</td></tr>
              <tr><td style="padding:8px 0;color:#64748b">Budget</td><td style="padding:8px 0;color:#1e293b">${budget}</td></tr>
              <tr><td style="padding:8px 0;color:#64748b">Services</td><td style="padding:8px 0;color:#1e293b">${services || "-"}</td></tr>
            </table>
            ${message ? `
            <div style="margin-top:20px;padding:16px;background:#f8fafc;border-radius:8px;border-left:3px solid #d4820a">
              <p style="margin:0 0 6px;font-size:12px;color:#64748b;text-transform:uppercase;letter-spacing:0.05em">Message</p>
              <p style="margin:0;color:#1e293b;font-size:14px;line-height:1.6">${message}</p>
            </div>` : ""}
            <div style="margin-top:24px">
              <a href="mailto:${email}?subject=Re: Your enquiry at Mayank Digital Labs" style="display:inline-block;background:#d4820a;color:#fff;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:600;font-size:14px">
                Reply to ${fullName} →
              </a>
            </div>
          </div>
        </div>
      `,
    });
    emailed = true;
    console.log(`[CONTACT] Email sent to ${TO} | messageId=${info.messageId} | accepted=${info.accepted?.length ?? 0} | rejected=${info.rejected?.length ?? 0}`);
  } catch (err) {
    console.error("[CONTACT] Email send failed:", err);
    // Last-resort record so a failed send can be recovered from the runtime logs.
    if (!saved) console.error("[CONTACT] Lead not delivered:", JSON.stringify({ name: raw.fullName, phone: raw.phone, email: raw.email, business: raw.businessName }));
  }

  if (!saved && !emailed) {
    return NextResponse.json({ error: "Failed to send. Please try again or contact us directly." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

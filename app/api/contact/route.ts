import { NextRequest, NextResponse } from "next/server";

const WEBHOOK = process.env.CONTACT_WEBHOOK_URL;

export async function POST(req: NextRequest) {
  const body = await req.json();

  const required = ["fullName", "businessName", "email", "phone", "budget"];
  for (const field of required) {
    if (!body[field]?.toString().trim()) {
      return NextResponse.json({ error: `${field} is required.` }, { status: 400 });
    }
  }

  console.log("[LEAD FORM]", JSON.stringify({ ...body, submittedAt: new Date().toISOString() }));

  if (WEBHOOK && WEBHOOK !== "PASTE_YOUR_APPS_SCRIPT_URL_HERE") {
    try {
      await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, submittedAt: new Date().toISOString(), source: "Website Lead Form" }),
      });
    } catch (err) {
      console.error("[LEAD FORM] Webhook delivery failed:", err);
    }
  }

  return NextResponse.json({ success: true });
}

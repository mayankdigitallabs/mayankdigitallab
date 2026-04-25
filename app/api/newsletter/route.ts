import { NextRequest, NextResponse } from "next/server";

const SHEETS_WEBHOOK = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

export async function POST(req: NextRequest) {
  const { email } = await req.json();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  if (!SHEETS_WEBHOOK || SHEETS_WEBHOOK === "PASTE_YOUR_APPS_SCRIPT_URL_HERE") {
    return NextResponse.json({ error: "Webhook not configured." }, { status: 500 });
  }

  const res = await fetch(SHEETS_WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Failed to subscribe. Try again." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Refreshes the Instagram long-lived access token.
// Triggered by Vercel Cron (see vercel.json) once per day. Long-lived tokens
// last 60 days; refreshing daily keeps the token rolling forward indefinitely.
// Tokens must be at least 24 hours old to refresh; the API rejects fresh ones,
// which is harmless on first run.
export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "INSTAGRAM_ACCESS_TOKEN not set" }, { status: 400 });
  }

  const url = `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${token}`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(
        { ok: false, status: res.status, error: data },
        { status: 500 },
      );
    }
    // data shape: { access_token, token_type, expires_in }
    // The refreshed token must be manually copied into Vercel env vars OR
    // pushed back via the Vercel API. For simplicity we just log it; check
    // the cron output in Vercel dashboard and update INSTAGRAM_ACCESS_TOKEN.
    return NextResponse.json({
      ok: true,
      expires_in_days: data.expires_in ? Math.floor(data.expires_in / 86400) : null,
      token_preview: data.access_token
        ? `${data.access_token.slice(0, 12)}...${data.access_token.slice(-6)}`
        : null,
      access_token: data.access_token,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
}

import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

const SECRET = "mdl-kv-debug-2026";

export async function GET(req: NextRequest) {
  const provided = req.nextUrl.searchParams.get("secret");
  if (provided !== SECRET) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const keys = Object.keys(process.env)
    .filter((k) => /KV|UPSTASH|REDIS|STORAGE/i.test(k))
    .sort();
  return NextResponse.json(
    {
      ok: true,
      matched: keys,
      hasUpstashUrl: Boolean(process.env.UPSTASH_REDIS_REST_URL),
      hasUpstashToken: Boolean(process.env.UPSTASH_REDIS_REST_TOKEN),
      hasKvUrl: Boolean(process.env.KV_REST_API_URL),
      hasKvToken: Boolean(process.env.KV_REST_API_TOKEN),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

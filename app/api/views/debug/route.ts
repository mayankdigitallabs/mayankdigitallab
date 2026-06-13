import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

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

  const url =
    process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL ?? null;
  const token =
    process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN ?? null;

  let redisTest: { ok: boolean; result?: unknown; error?: string } = {
    ok: false,
    error: "no url/token",
  };

  if (url && token) {
    try {
      const r = new Redis({ url, token });
      const v = await r.incr("blog:views:__debug__");
      redisTest = { ok: true, result: v };
    } catch (e: unknown) {
      const msg = e instanceof Error ? `${e.name}: ${e.message}` : String(e);
      redisTest = { ok: false, error: msg };
    }
  }

  return NextResponse.json(
    {
      ok: true,
      matched: keys,
      hasUrl: Boolean(url),
      hasToken: Boolean(token),
      urlPreview: url ? url.slice(0, 30) + "..." : null,
      redisTest,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

import { NextRequest, NextResponse } from "next/server";
import { getBlogViewsBatch } from "@/lib/views";

export const runtime = "edge";

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,99}$/;

export async function GET(req: NextRequest) {
  const slugsParam = req.nextUrl.searchParams.get("slugs") ?? "";
  const slugs = slugsParam
    .split(",")
    .map((s) => s.trim())
    .filter((s) => SLUG_RE.test(s))
    .slice(0, 200);

  const counts = await getBlogViewsBatch(slugs);
  return NextResponse.json(
    { counts },
    { headers: { "Cache-Control": "no-store" } }
  );
}

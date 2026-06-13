import { NextRequest, NextResponse } from "next/server";
import { getBlogViewsBatch } from "@/lib/views";

export const runtime = "edge";

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,99}$/;

function sanitize(input: string[] | undefined | null): string[] {
  if (!Array.isArray(input)) return [];
  return input
    .filter((s): s is string => typeof s === "string")
    .map((s) => s.trim())
    .filter((s) => SLUG_RE.test(s))
    .slice(0, 500);
}

export async function GET(req: NextRequest) {
  const slugsParam = req.nextUrl.searchParams.get("slugs") ?? "";
  const slugs = sanitize(slugsParam.split(","));
  const counts = await getBlogViewsBatch(slugs);
  return NextResponse.json(
    { counts },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: NextRequest) {
  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    body = null;
  }
  const raw = body && typeof body === "object" && "slugs" in body
    ? (body as { slugs?: unknown }).slugs
    : null;
  const slugs = sanitize(Array.isArray(raw) ? (raw as string[]) : []);
  const counts = await getBlogViewsBatch(slugs);
  return NextResponse.json(
    { counts },
    { headers: { "Cache-Control": "no-store" } }
  );
}

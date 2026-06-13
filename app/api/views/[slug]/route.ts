import { NextRequest, NextResponse } from "next/server";
import { incrementBlogView, getBlogViews } from "@/lib/views";

export const runtime = "edge";

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,99}$/;

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  if (!SLUG_RE.test(slug)) {
    return NextResponse.json({ count: 0 }, { status: 400 });
  }
  const count = await getBlogViews(slug);
  return NextResponse.json(
    { count },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  if (!SLUG_RE.test(slug)) {
    return NextResponse.json({ count: 0 }, { status: 400 });
  }
  const count = await incrementBlogView(slug);
  return NextResponse.json(
    { count },
    { headers: { "Cache-Control": "no-store" } }
  );
}

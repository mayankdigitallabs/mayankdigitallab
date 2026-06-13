import { kv } from "@vercel/kv";

function kvAvailable(): boolean {
  return Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

function key(slug: string): string {
  return `blog:views:${slug}`;
}

export async function incrementBlogView(slug: string): Promise<number> {
  if (!kvAvailable()) return 0;
  try {
    return await kv.incr(key(slug));
  } catch {
    return 0;
  }
}

export async function getBlogViews(slug: string): Promise<number> {
  if (!kvAvailable()) return 0;
  try {
    const v = await kv.get<number>(key(slug));
    return typeof v === "number" ? v : 0;
  } catch {
    return 0;
  }
}

export async function getBlogViewsBatch(
  slugs: string[]
): Promise<Record<string, number>> {
  const result: Record<string, number> = {};
  if (!kvAvailable() || slugs.length === 0) {
    for (const s of slugs) result[s] = 0;
    return result;
  }
  try {
    const keys = slugs.map(key);
    const values = await kv.mget<(number | null)[]>(...keys);
    slugs.forEach((s, i) => {
      const v = values[i];
      result[s] = typeof v === "number" ? v : 0;
    });
    return result;
  } catch {
    for (const s of slugs) result[s] = 0;
    return result;
  }
}

export function formatViewCount(n: number): string {
  if (n < 1000) return String(n);
  if (n < 10000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  if (n < 1000000) return Math.round(n / 1000) + "K";
  return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
}

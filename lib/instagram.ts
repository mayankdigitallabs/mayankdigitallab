import type { InstagramPost } from "@/data/instagram";
import { instagramPosts as fallbackPosts, instagramProfileUrl } from "@/data/instagram";

type InstagramApiMedia = {
  id: string;
  caption?: string;
  media_url: string;
  thumbnail_url?: string;
  permalink: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  timestamp: string;
};

type InstagramApiResponse = {
  data?: InstagramApiMedia[];
  error?: { message: string };
};

const FALLBACK_GRADIENTS = [
  "from-orange-500 via-amber-500 to-yellow-400",
  "from-pink-500 via-rose-500 to-orange-400",
  "from-fuchsia-500 via-pink-500 to-amber-400",
  "from-indigo-500 via-purple-500 to-pink-400",
  "from-sky-500 via-cyan-500 to-amber-400",
  "from-emerald-500 via-teal-500 to-cyan-400",
];

function truncateCaption(caption: string | undefined, max = 220): string {
  if (!caption) return "";
  const cleaned = caption.trim();
  if (cleaned.length <= max) return cleaned;
  return cleaned.slice(0, max - 1).trimEnd() + "...";
}

export async function getInstagramPosts(limit = 8): Promise<InstagramPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return fallbackPosts;

  const fields = "id,caption,media_url,thumbnail_url,permalink,media_type,timestamp";
  const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=${limit}&access_token=${token}`;

  try {
    const res = await fetch(url, { next: { revalidate: 21600 } });
    if (!res.ok) {
      console.warn("[instagram] fetch failed:", res.status, await res.text().catch(() => ""));
      return fallbackPosts;
    }
    const json = (await res.json()) as InstagramApiResponse;
    if (json.error || !json.data?.length) {
      if (json.error) console.warn("[instagram] api error:", json.error.message);
      return fallbackPosts;
    }

    return json.data.map((item, idx) => {
      const isVideo = item.media_type === "VIDEO";
      return {
        id: item.id,
        image: isVideo ? item.thumbnail_url ?? item.media_url : item.media_url,
        gradient: FALLBACK_GRADIENTS[idx % FALLBACK_GRADIENTS.length],
        caption: truncateCaption(item.caption) || "View this post on Instagram",
        postUrl: item.permalink || instagramProfileUrl,
      } satisfies InstagramPost;
    });
  } catch (err) {
    console.warn("[instagram] fetch threw:", err);
    return fallbackPosts;
  }
}

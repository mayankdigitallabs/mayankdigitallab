import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Meeting Bots: Zoom & Otter 2026",
  description:
    "AI meeting bots Otter.ai, Fireflies, and Zoom AI are changing how teams work. Compare transcription accuracy, action items, privacy, and best use cases now.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-meeting-bots-zoom-otter-2026",
  },
  openGraph: {
    title: "AI Meeting Bots: Zoom, Otter & Fireflies 2026",
    description:
      "AI meeting bots Otter.ai, Fireflies, and Zoom AI are changing how teams work. Compare transcription accuracy, action items, privacy, and best use cases now.",
    url: "https://www.mayankdigitallabs.in/blog/ai-meeting-bots-zoom-otter-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/4974912/pexels-photo-4974912.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "AI meeting bots 2026 — video call with transcription overlay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Meeting Bots: Zoom, Otter & Fireflies 2026",
    description:
      "AI meeting bots Otter.ai, Fireflies, and Zoom AI are changing how teams work. Compare transcription accuracy, action items, privacy, and best use cases now.",
    images: [
      "https://images.pexels.com/photos/4974912/pexels-photo-4974912.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogAiMeetingBotsPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "ai-meeting-bots-zoom-otter-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

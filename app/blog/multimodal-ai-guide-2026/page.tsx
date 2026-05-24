import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Multimodal AI Guide 2026: Vision, Audio & Text AI Explained",
  description:
    "Multimodal AI 2026 — what it is, how vision-language models work, top models compared with real use cases, and how to start building with multimodal AI.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/multimodal-ai-guide-2026",
  },
  openGraph: {
    title: "Multimodal AI Guide 2026: Vision, Audio & Text AI Explained",
    description:
      "Multimodal AI 2026 — what it is, how vision-language models work, top models compared with real use cases, and how to start building with multimodal AI.",
    url: "https://www.mayankdigitallabs.in/blog/multimodal-ai-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "multimodal ai 2026 — AI system processing images, text and audio simultaneously",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Multimodal AI Guide 2026: Vision, Audio & Text AI Explained",
    description:
      "What multimodal AI is, how it works, top models compared, and how to start using vision + text AI in your projects in 2026.",
    images: [
      "https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function MultimodalAiGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "multimodal-ai-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

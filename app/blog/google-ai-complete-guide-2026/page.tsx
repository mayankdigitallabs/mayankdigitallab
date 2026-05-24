import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Google AI 2026: Complete Guide to Every Product Launched",
  description:
    "Google AI 2026 — Gemini 2.5 Pro, Veo 3, Project Astra, Imagen 4, and NotebookLM. Pricing, use cases, step-by-step setup for developers and businesses.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/google-ai-complete-guide-2026",
  },
  openGraph: {
    title: "Google AI 2026: Complete Guide to Every Product Launched",
    description:
      "Google AI 2026 — Gemini 2.5 Pro, Veo 3, Project Astra, Imagen 4, and NotebookLM. Pricing, use cases, step-by-step setup for developers and businesses.",
    url: "https://www.mayankdigitallabs.in/blog/google-ai-complete-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "google ai 2026 — developer using Google AI products including Gemini and AI Studio on multiple screens",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Google AI 2026: Complete Guide to Every Product Launched",
    description:
      "Every Google AI product in 2026 — Gemini 2.5, Veo 3, Astra, NotebookLM — with pricing, use cases, and how to start for free.",
    images: [
      "https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function GoogleAiCompleteGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "google-ai-complete-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Claude Memory 2026: Persistent Context Guide",
  description:
    "Claude Memory feature 2026 — how persistent memory works, how to use it well, privacy controls, and how it differs from ChatGPT Memory. Beginner guide.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/claude-memory-feature-guide-2026",
  },
  openGraph: {
    title: "Claude Memory 2026: Persistent Context Guide",
    description:
      "Claude Memory feature 2026 — how persistent memory works, how to use it well, privacy controls, and how it differs from ChatGPT Memory. Beginner guide.",
    url: "https://www.mayankdigitallabs.in/blog/claude-memory-feature-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/8438932/pexels-photo-8438932.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "claude memory feature — laptop screen showing Claude AI with memory list visible",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Memory 2026: Persistent Context Guide",
    description:
      "How Claude's persistent memory works and how to use it for better AI chats in 2026.",
    images: [
      "https://images.pexels.com/photos/8438932/pexels-photo-8438932.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function ClaudeMemoryFeaturePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "claude-memory-feature-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

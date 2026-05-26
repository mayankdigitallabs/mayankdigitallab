import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Google I/O 2026: All AI Launches",
  description:
    "Google I/O 2026 launched Gemini Omni, AI Mode for 1 billion users, smart glasses & Universal Cart. Every major AI announcement from Google explained simply.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/google-io-2026-ai-launches-gemini",
  },
  openGraph: {
    title: "Google I/O 2026: Gemini Omni, AI Search & Glasses",
    description:
      "Google I/O 2026 launched Gemini Omni, AI Mode for 1 billion users, smart glasses & Universal Cart. Every major AI announcement from Google explained simply.",
    url: "https://www.mayankdigitallabs.in/blog/google-io-2026-ai-launches-gemini",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/8386450/pexels-photo-8386450.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Google I/O 2026 AI launches — Gemini Omni, AI Search, and smart glasses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Google I/O 2026: Every AI Launch Explained",
    description:
      "Google I/O 2026 launched Gemini Omni, AI Mode for 1 billion users, smart glasses & Universal Cart. Every major AI announcement from Google explained simply.",
    images: [
      "https://images.pexels.com/photos/8386450/pexels-photo-8386450.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "google-io-2026-ai-launches-gemini.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

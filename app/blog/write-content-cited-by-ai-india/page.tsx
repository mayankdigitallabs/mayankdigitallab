import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Write Content Cited by AI India 2026",
  description:
    "Write content ChatGPT, Gemini, Perplexity, and Claude actually cite. Six structural patterns, a quotable formula, and Indian outlets that move citations.",
  keywords: [
    "content for AI citation india",
    "write for chatgpt india",
    "AI content strategy india 2026",
    "GEO content writing india",
    "be cited by AI india",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/write-content-cited-by-ai-india",
  },
  openGraph: {
    title: "How to Write Content Cited by ChatGPT, Gemini & Claude India",
    description:
      "Write content ChatGPT, Gemini, Perplexity, and Claude actually cite. Six structural patterns, a quotable formula, and Indian outlets that move citations.",
    url: "https://www.mayankdigitallabs.in/blog/write-content-cited-by-ai-india",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/17483874/pexels-photo-17483874.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Write content cited by AI in India: writer at a desk drafting an article with ChatGPT open on a second screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Write Content Cited by ChatGPT, Gemini & Claude (India 2026)",
    description:
      "Write content ChatGPT, Gemini, Perplexity, and Claude actually cite. Six structural patterns, a quotable formula, and Indian outlets that move citations.",
    images: [
      "https://images.pexels.com/photos/17483874/pexels-photo-17483874.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function WriteContentCitedByAIIndiaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "write-content-cited-by-ai-india.html"),
    "utf8",
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

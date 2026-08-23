import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI News Anchors: Synthetic Journalists",
  description: "AI news anchors are fully synthetic journalists reading news 24/7 in multiple languages. How Indian TV channels like Aaj Tak and Odisha TV are using AI anchors.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-news-anchors-synthetic-journalists-2026" },
  openGraph: {
    title: "AI News Anchors on Indian TV: Who Is Sana?",
    description: "AI news anchors are fully synthetic journalists reading news 24/7 in multiple languages. How Indian TV channels like Aaj Tak and Odisha TV are using AI anchors.",
    url: "https://www.mayankdigitallabs.in/blog/ai-news-anchors-synthetic-journalists-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/10464787/pexels-photo-10464787.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI news anchor synthetic journalist Indian TV" }],
  },
  twitter: { card: "summary_large_image", title: "AI News Anchors on Indian TV: Who Is Sana?", description: "Aaj Tak's 'Sana' reads news 24/7 and never needs a break. Inside India's AI news anchor revolution and what it means for journalism.", images: ["https://images.pexels.com/photos/10464787/pexels-photo-10464787.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-news-anchors-synthetic-journalists-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

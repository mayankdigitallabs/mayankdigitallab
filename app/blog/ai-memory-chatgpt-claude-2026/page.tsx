import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Memory: ChatGPT & Claude 2026",
  description: "ChatGPT Memory, Claude Projects & Gemini now build persistent profiles about you. Learn what gets stored, the privacy risks, and how to delete AI memory.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-memory-chatgpt-claude-2026" },
  openGraph: {
    title: "AI Memory 2026: How ChatGPT & Claude Track You",
    description: "ChatGPT Memory, Claude Projects & Gemini now build persistent profiles about you. Learn what gets stored, the privacy risks, and how to delete AI memory.",
    url: "https://www.mayankdigitallabs.in/blog/ai-memory-chatgpt-claude-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI memory 2026 - ChatGPT and Claude building user profiles over time" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Memory 2026: How ChatGPT & Claude Track You",
    description: "ChatGPT Memory, Claude Projects & Gemini now build persistent profiles about you. Learn what gets stored, the privacy risks, and how to delete AI memory.",
    images: ["https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-memory-chatgpt-claude-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

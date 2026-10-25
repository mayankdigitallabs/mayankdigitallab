import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Tokens Explained 2026",
  description: "AI tokens control how LLMs read and charge for text. Learn what tokens are, how tokenization works, token limits per model, and 6 ways to cut your AI API costs.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-tokens-explained-2026" },
  openGraph: {
    title: "AI Tokens Explained: What They Are and Why They Cost Money",
    description: "AI tokens control how LLMs read and charge for text. Learn what tokens are, how tokenization works, token limits per model, and 6 ways to cut your AI API costs.",
    url: "https://www.mayankdigitallabs.in/blog/ai-tokens-explained-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2105927/pexels-photo-2105927.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI tokens explained" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Tokens Explained: What They Are and Why They Cost Money in 2026",
    description: "AI tokens control how LLMs read and charge for text. Learn what tokens are, how tokenization works, token limits per model, and 6 ways to cut your AI API costs.",
    images: ["https://images.pexels.com/photos/2105927/pexels-photo-2105927.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-tokens-explained-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

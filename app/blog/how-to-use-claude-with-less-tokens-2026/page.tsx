import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How to Use Claude with Less Tokens: Guide 2026 — Mayank Digital Lab",
  description: "Learn how to use Claude AI with fewer tokens and save money. Simple tricks to write better prompts, cut costs, and get smarter answers in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-to-use-claude-with-less-tokens-2026",
  },
  openGraph: {
    title: "How to Use Claude with Less Tokens: Complete Guide 2026",
    description: "Learn how to use Claude AI with fewer tokens and save money. Simple tricks to write better prompts, cut costs, and get smarter answers in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-use-claude-with-less-tokens-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "How to use Claude with less tokens — prompt engineering tips 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Use Claude with Less Tokens: Complete Guide 2026",
    description: "Learn how to use Claude AI with fewer tokens and save money. Simple tricks, better prompts, lower API costs.",
    images: ["https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogHowToUseClaudeWithLessTokensPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "how-to-use-claude-with-less-tokens-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

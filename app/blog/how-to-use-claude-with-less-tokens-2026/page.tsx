import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Save Claude Tokens: Prompt Tips 2026",
  description: "Cut Claude API costs in 2026 with 12 proven token-saving prompt patterns. Shorter prompts, better output, and up to 60% fewer tokens without losing quality.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-to-use-claude-with-less-tokens-2026",
  },
  openGraph: {
    title: "Use Claude with 60% Fewer Tokens: Complete Guide 2026",
    description: "Cut Claude API costs in 2026 with 12 proven token-saving prompt patterns. Shorter prompts, better output, and up to 60% fewer tokens without losing quality.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-use-claude-with-less-tokens-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "How to use Claude with less tokens - prompt engineering tips 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Use Claude with 60% Fewer Tokens: Complete Guide 2026",
    description: "Cut Claude API costs in 2026 with 12 proven token-saving prompt patterns. Shorter prompts, better output, and up to 60% fewer tokens without losing quality.",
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

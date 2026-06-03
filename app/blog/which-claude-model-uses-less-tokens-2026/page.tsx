import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Which Claude Model Uses Less Tokens",
  description:
    "Which Claude model uses fewer tokens in 2026? Haiku costs 94% less than Opus per token. Full comparison of Haiku vs Sonnet vs Opus: cost, speed and use cases.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/which-claude-model-uses-less-tokens-2026",
  },
  openGraph: {
    title: "Which Claude Model Uses Fewer Tokens: Haiku vs Opus",
    description:
      "Which Claude model uses fewer tokens in 2026? Haiku costs 94% less than Opus per token. Full comparison of Haiku vs Sonnet vs Opus: cost, speed and use cases.",
    url: "https://www.mayankdigitallabs.in/blog/which-claude-model-uses-less-tokens-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Which Claude model uses less tokens - developer comparing AI model pricing on screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Which Claude Model Uses Fewer Tokens: Haiku vs Opus",
    description:
      "Which Claude model uses fewer tokens in 2026? Haiku costs 94% less than Opus per token. Full comparison of Haiku vs Sonnet vs Opus: cost, speed and use cases.",
    images: [
      "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    creator: "@mayankdigitallabs",
  },
};

export default function WhichClaudeModelUsesLessTokensPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "which-claude-model-uses-less-tokens-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

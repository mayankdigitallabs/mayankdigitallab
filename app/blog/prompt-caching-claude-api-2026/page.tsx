import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Prompt Caching in Claude API 2026: Save 90% Tokens",
  description:
    "Prompt caching in Claude API 2026 — how it works, save up to 90% on tokens, real cost comparisons, code examples, and best practices. Beginner-friendly guide.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/prompt-caching-claude-api-2026",
  },
  openGraph: {
    title: "Prompt Caching in Claude API 2026: Save 90% Tokens",
    description:
      "Prompt caching in Claude API 2026 — how it works, save up to 90% on tokens, real cost comparisons, code examples, and best practices. Beginner-friendly guide.",
    url: "https://www.mayankdigitallabs.in/blog/prompt-caching-claude-api-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "prompt caching claude api — developer saving tokens with cache configuration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prompt Caching in Claude API 2026: Save 90% Tokens",
    description:
      "How prompt caching in Claude API works, saves up to 90% on tokens, with code examples and best practices.",
    images: [
      "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function PromptCachingClaudeApiPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "prompt-caching-claude-api-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

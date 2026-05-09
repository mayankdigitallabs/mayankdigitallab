import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How to Use Claude with Fewer Tokens in 2026 (Save API Cost)",
  description: "How to use Claude with fewer tokens in 2026: prompt patterns, context control, and response strategies that reduce cost without losing output quality.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-to-use-claude-with-less-tokens-2026",
  },
  openGraph: {
    title: "How to Use Claude with Fewer Tokens in 2026 (Save API Cost)",
    description: "How to use Claude with fewer tokens in 2026: prompt patterns, context control, and response strategies that reduce cost without losing output quality.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-use-claude-with-less-tokens-2026",
    siteName: "Mayank Digital Labs",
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
    title: "How to Use Claude with Fewer Tokens in 2026 (Save API Cost)",
    description: "How to use Claude with fewer tokens in 2026: prompt patterns, context control, and response strategies that reduce cost without losing output quality.",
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

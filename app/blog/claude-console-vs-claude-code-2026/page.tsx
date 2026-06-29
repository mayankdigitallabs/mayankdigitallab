import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Claude Console vs Claude Code 2026",
  description:
    "Claude Console or Claude Code in 2026? Compare both Anthropic tools side by side, learn when each makes sense, and pick the right one for your workflow.",
  keywords: [
    "claude console",
    "claude code",
    "claude console vs claude code",
    "anthropic tools 2026",
    "claude developer tools",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/claude-console-vs-claude-code-2026",
  },
  openGraph: {
    title: "Claude Console vs Claude Code: Which to Use in 2026",
    description:
      "Claude Console or Claude Code in 2026? Compare both Anthropic tools side by side, learn when each makes sense, and pick the right one for your workflow.",
    url: "https://www.mayankdigitallabs.in/blog/claude-console-vs-claude-code-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/12899149/pexels-photo-12899149.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Developer at laptop deciding between Claude Console and Claude Code workflows",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Console vs Claude Code 2026",
    description:
      "Claude Console or Claude Code in 2026? Compare both Anthropic tools side by side, learn when each makes sense, and pick the right one for your workflow.",
    images: [
      "https://images.pexels.com/photos/12899149/pexels-photo-12899149.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "claude-console-vs-claude-code-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

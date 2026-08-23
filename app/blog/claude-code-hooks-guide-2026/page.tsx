import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Claude Code Hooks Guide 2026",
  description:
    "Claude Code Hooks guide 2026 - what hooks are, how to set them up, 8 powerful examples, and how to automate your dev workflow with Claude Code in minutes.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/claude-code-hooks-guide-2026",
  },
  openGraph: {
    title: "Claude Code Hooks Guide 2026: Automate Your Workflow",
    description:
      "Claude Code Hooks guide 2026 - what hooks are, how to set them up, 8 powerful examples, and how to automate your dev workflow with Claude Code in minutes.",
    url: "https://www.mayankdigitallabs.in/blog/claude-code-hooks-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/4974914/pexels-photo-4974914.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "claude code hooks - terminal window showing automated commands triggered by Claude Code events",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Code Hooks Guide 2026: Automate Your Workflow",
    description:
      "Claude Code Hooks guide 2026 - what hooks are, how to set them up, 8 powerful examples, and how to automate your dev workflow with Claude Code in minutes.",
    images: [
      "https://images.pexels.com/photos/4974914/pexels-photo-4974914.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function ClaudeCodeHooksGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "claude-code-hooks-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

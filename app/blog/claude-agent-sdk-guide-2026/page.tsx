import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Claude Agent SDK Guide 2026: Build Custom AI Agents",
  description:
    "Claude Agent SDK guide 2026 — build custom AI agents with Anthropic's official SDK. Setup, tools, examples, and real-world agent use cases for businesses.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/claude-agent-sdk-guide-2026",
  },
  openGraph: {
    title: "Claude Agent SDK Guide 2026: Build Custom AI Agents",
    description:
      "Claude Agent SDK guide 2026 — build custom AI agents with Anthropic's official SDK. Setup, tools, examples, and real-world agent use cases for businesses.",
    url: "https://www.mayankdigitallabs.in/blog/claude-agent-sdk-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "claude agent sdk — developer building custom AI agent at multiple screens",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Agent SDK Guide 2026: Build Custom AI Agents",
    description:
      "Build custom AI agents with the Claude Agent SDK — setup, tools, real-world examples.",
    images: [
      "https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function ClaudeAgentSdkGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "claude-agent-sdk-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Build a Chatbot with Claude API",
  description:
    "Build a chatbot with Claude API step by step: setup, prompts, streaming, function calling, deployment. A complete 2026 guide with Node, Python and TypeScript.",
  keywords: [
    "build chatbot claude api",
    "claude chatbot tutorial",
    "anthropic api chatbot",
    "claude api node tutorial",
    "claude chatbot deployment",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/build-chatbot-claude-api-guide",
  },
  openGraph: {
    title: "How to Build a Chatbot with Claude API: Step by Step",
    description:
      "Build a chatbot with Claude API step by step: setup, prompts, streaming, function calling, deployment. A complete 2026 guide with Node, Python and TypeScript.",
    url: "https://www.mayankdigitallabs.in/blog/build-chatbot-claude-api-guide",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/31466991/pexels-photo-31466991.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Smartphone showing chatbot conversation, build chatbot with Claude API step by step",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Build a Chatbot with Claude API 2026",
    description:
      "Build a chatbot with Claude API step by step: setup, prompts, streaming, function calling, deployment. A complete 2026 guide with Node, Python and TypeScript.",
    images: [
      "https://images.pexels.com/photos/31466991/pexels-photo-31466991.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "build-chatbot-claude-api-guide.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

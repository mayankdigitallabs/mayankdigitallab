import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Agents vs Chatbots 2026: What's the Difference?",
  description:
    "AI agents vs chatbots 2026 — key differences explained, real use cases, which one your business needs, and top platforms compared. Beginner-friendly guide.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-agents-vs-chatbots-2026",
  },
  openGraph: {
    title: "AI Agents vs Chatbots 2026: What's the Difference?",
    description:
      "AI agents vs chatbots 2026 — key differences explained, real use cases, which one your business needs, and top platforms compared. Beginner-friendly guide.",
    url: "https://www.mayankdigitallabs.in/blog/ai-agents-vs-chatbots-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "ai agents vs chatbots — futuristic robot representing autonomous AI agent technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Agents vs Chatbots 2026: What's the Difference?",
    description:
      "Key differences between AI agents and chatbots, real use cases, and which one your business actually needs in 2026.",
    images: [
      "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiAgentsVsChatbotsPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-agents-vs-chatbots-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

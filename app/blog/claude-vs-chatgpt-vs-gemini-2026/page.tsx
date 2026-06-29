import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Claude vs ChatGPT vs Gemini 2026",
  description:
    "Claude vs ChatGPT vs Gemini in 2026: coding, reasoning, pricing, context window, India access, agent use. A detailed comparison to pick the right model.",
  keywords: [
    "claude vs chatgpt vs gemini",
    "claude vs chatgpt 2026",
    "best ai model 2026",
    "anthropic vs openai vs google",
    "ai model comparison india",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/claude-vs-chatgpt-vs-gemini-2026",
  },
  openGraph: {
    title: "Claude vs ChatGPT vs Gemini: Detailed Comparison 2026",
    description:
      "Claude vs ChatGPT vs Gemini in 2026: coding, reasoning, pricing, context window, India access, agent use. A detailed comparison to pick the right model.",
    url: "https://www.mayankdigitallabs.in/blog/claude-vs-chatgpt-vs-gemini-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/30530412/pexels-photo-30530412.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Laptop screen showing AI chatbot prompt, comparing Claude ChatGPT and Gemini",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude vs ChatGPT vs Gemini 2026",
    description:
      "Claude vs ChatGPT vs Gemini in 2026: coding, reasoning, pricing, context window, India access, agent use. A detailed comparison to pick the right model.",
    images: [
      "https://images.pexels.com/photos/30530412/pexels-photo-30530412.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "claude-vs-chatgpt-vs-gemini-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Open Source AI Models 2026: Llama vs Mistral vs DeepSeek",
  description:
    "Open source AI models 2026 — Llama 3, Mistral, and DeepSeek compared on speed, accuracy, cost, and best use cases. Which free LLM to self-host in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/open-source-ai-models-llama-mistral-deepseek-2026",
  },
  openGraph: {
    title: "Open Source AI Models 2026: Llama vs Mistral vs DeepSeek",
    description:
      "Open source AI models 2026 — Llama 3, Mistral, and DeepSeek compared on speed, accuracy, cost, and best use cases. Which free LLM to self-host in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/open-source-ai-models-llama-mistral-deepseek-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/2004161/pexels-photo-2004161.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "open source ai models 2026 — developer working with code for self-hosted LLM deployment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Source AI Models 2026: Llama vs Mistral vs DeepSeek",
    description:
      "Llama 3, Mistral, and DeepSeek compared on speed, accuracy, and cost. Which free LLM to self-host in 2026.",
    images: [
      "https://images.pexels.com/photos/2004161/pexels-photo-2004161.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function OpenSourceAiModelsPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "open-source-ai-models-llama-mistral-deepseek-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

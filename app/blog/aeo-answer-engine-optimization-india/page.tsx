import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AEO India: Plain English Guide 2026",
  description:
    "Answer Engine Optimization (AEO) helps your business appear in direct AI answers on Google, ChatGPT, and Perplexity. Here is how it works for India in 2026.",
  keywords: [
    "answer engine optimization india",
    "AEO india 2026",
    "voice search SEO india",
    "AI answer box india",
    "featured snippet optimization india",
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/aeo-answer-engine-optimization-india",
  },
  openGraph: {
    title: "What is AEO (Answer Engine Optimization)? India 2026",
    description:
      "Answer Engine Optimization (AEO) helps your business appear in direct AI answers on Google, ChatGPT, and Perplexity. Here is how it works for India in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/aeo-answer-engine-optimization-india",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/20870794/pexels-photo-20870794.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Answer Engine Optimization India: laptop screen showing an AI-generated direct answer with citations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What is AEO (Answer Engine Optimization)? India 2026",
    description:
      "Answer Engine Optimization (AEO) helps your business appear in direct AI answers on Google, ChatGPT, and Perplexity. Here is how it works for India in 2026.",
    images: [
      "https://images.pexels.com/photos/20870794/pexels-photo-20870794.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AeoAnswerEngineOptimizationIndiaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "aeo-answer-engine-optimization-india.html"),
    "utf8",
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

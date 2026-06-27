import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Rank in ChatGPT & Gemini Delhi NCR",
  description:
    "Want your Delhi NCR business cited inside ChatGPT, Gemini, and Perplexity? Here is how GEO works, plus the 60-day playbook to rank in AI search in 2026.",
  keywords: [
    "rank on chatgpt india",
    "appear on perplexity india",
    "gemini SEO delhi",
    "AI search visibility delhi ncr",
    "GEO agency delhi ncr",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/how-to-rank-on-chatgpt-gemini-perplexity-delhi-ncr",
  },
  openGraph: {
    title: "How to Rank on ChatGPT, Gemini & Perplexity: Delhi NCR",
    description:
      "Want your Delhi NCR business cited inside ChatGPT, Gemini, and Perplexity? Here is how GEO works, plus the 60-day playbook to rank in AI search in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-rank-on-chatgpt-gemini-perplexity-delhi-ncr",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/17483907/pexels-photo-17483907.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Rank on ChatGPT, Gemini and Perplexity for Delhi NCR businesses, AI search results on a laptop screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Rank on ChatGPT, Gemini & Perplexity: Delhi NCR",
    description:
      "Want your Delhi NCR business cited inside ChatGPT, Gemini, and Perplexity? Here is how GEO works, plus the 60-day playbook to rank in AI search in 2026.",
    images: [
      "https://images.pexels.com/photos/17483907/pexels-photo-17483907.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function HowToRankOnChatGptGeminiPerplexityDelhiNcrPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "how-to-rank-on-chatgpt-gemini-perplexity-delhi-ncr.html",
    ),
    "utf8",
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

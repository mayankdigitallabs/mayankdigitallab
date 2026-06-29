import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "LLM SEO for Delhi NCR Businesses",
  description:
    "Small businesses in Delhi NCR can now get cited by ChatGPT, Claude, and Perplexity without a big budget. A practical LLM SEO playbook for 2026, with costs.",
  keywords: [
    "LLM SEO india",
    "LLM optimization delhi ncr",
    "small business AI SEO india",
    "get cited by chatgpt india",
    "AI visibility small business delhi",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/llm-seo-small-business-delhi-ncr",
  },
  openGraph: {
    title: "LLM SEO for Small Businesses in Delhi NCR (2026)",
    description:
      "Small businesses in Delhi NCR can now get cited by ChatGPT, Claude, and Perplexity without a big budget. A practical LLM SEO playbook for 2026, with costs.",
    url: "https://www.mayankdigitallabs.in/blog/llm-seo-small-business-delhi-ncr",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/16094046/pexels-photo-16094046.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "LLM SEO for Delhi NCR small businesses: a shop owner using ChatGPT on a laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LLM SEO for Small Businesses in Delhi NCR (2026)",
    description:
      "Small businesses in Delhi NCR can now get cited by ChatGPT, Claude, and Perplexity without a big budget. A practical LLM SEO playbook for 2026, with costs.",
    images: [
      "https://images.pexels.com/photos/16094046/pexels-photo-16094046.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function LlmSeoSmallBusinessDelhiNcrPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "llm-seo-small-business-delhi-ncr.html"),
    "utf8",
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

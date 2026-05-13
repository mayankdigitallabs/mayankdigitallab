import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "What is LLM.txt? Add It to Your Website 2026",
  description:
    "Learn what LLM.txt is and why every website needs it in 2026. Step-by-step guide to add LLM.txt to WordPress, Shopify, Next.js, and custom-coded websites.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/llm-txt-website-guide-2026",
  },
  openGraph: {
    title: "What is LLM.txt? Add It to Your Website 2026",
    description:
      "Learn what LLM.txt is and why every website needs it in 2026. Step-by-step guide to add LLM.txt to WordPress, Shopify, Next.js, and custom-coded websites.",
    url: "https://www.mayankdigitallabs.in/blog/llm-txt-website-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "LLM.txt website guide — developer setting up AI discovery file",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What is LLM.txt? Add It to Your Website 2026",
    description:
      "Learn what LLM.txt is and how to add it to WordPress, Shopify, Next.js, and custom-coded websites in 2026.",
    images: [
      "https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function LlmTxtWebsiteGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "llm-txt-website-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

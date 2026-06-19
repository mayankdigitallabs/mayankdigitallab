import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "What is GEO India 2026",
  description:
    "What is GEO and why does it matter for Indian businesses? Generative Engine Optimization gets you cited on ChatGPT, Gemini, and Perplexity AI search in 2026.",
  keywords: [
    "generative engine optimization india",
    "GEO SEO india",
    "what is GEO 2026",
    "AI search optimization india",
    "LLM optimization india",
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/what-is-geo-india-2026",
  },
  openGraph: {
    title: "What is GEO (Generative Engine Optimization)? India 2026",
    description:
      "What is GEO and why does it matter for Indian businesses? Generative Engine Optimization gets you cited on ChatGPT, Gemini, and Perplexity AI search in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/what-is-geo-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/16094039/pexels-photo-16094039.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Generative Engine Optimization India: hands typing on a laptop showing the ChatGPT interface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What is GEO? India 2026 Guide for AI Search",
    description:
      "Generative Engine Optimization (GEO) gets your brand cited inside ChatGPT, Gemini, and Perplexity. 90-day playbook for Indian businesses in 2026.",
    images: [
      "https://images.pexels.com/photos/16094039/pexels-photo-16094039.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function WhatIsGeoIndia2026Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "what-is-geo-india-2026.html"),
    "utf8",
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

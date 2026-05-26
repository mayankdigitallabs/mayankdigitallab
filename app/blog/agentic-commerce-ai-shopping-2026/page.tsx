import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Agentic Commerce AI Shopping 2026",
  description:
    "Agentic commerce lets AI shop for you in 2026. See how Perplexity, ChatGPT, and Google AI compare prices and buy products automatically on your behalf now.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/agentic-commerce-ai-shopping-2026",
  },
  openGraph: {
    title: "Agentic Commerce: AI That Shops for You 2026",
    description:
      "Agentic commerce lets AI shop for you in 2026. See how Perplexity, ChatGPT, and Google AI compare prices and buy products automatically on your behalf now.",
    url: "https://www.mayankdigitallabs.in/blog/agentic-commerce-ai-shopping-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Agentic commerce AI shopping 2026 — phone with shopping cart",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Commerce: AI That Shops for You 2026",
    description:
      "Agentic commerce lets AI shop for you in 2026. See how Perplexity, ChatGPT, and Google AI compare prices and buy products automatically on your behalf now.",
    images: [
      "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogAgenticCommercePage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "agentic-commerce-ai-shopping-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

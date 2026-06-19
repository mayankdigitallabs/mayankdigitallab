import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Traditional SEO vs AI SEO 2026",
  description:
    "Should you focus on traditional Google SEO or shift to AI SEO in 2026? Honest breakdown of what's changed and what Indian businesses should prioritise.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/traditional-seo-vs-ai-seo-india-2026",
  },
  openGraph: {
    title: "Traditional SEO vs AI SEO India 2026",
    description:
      "Should you focus on traditional Google SEO or shift to AI SEO in 2026? Honest breakdown of what's changed and what Indian businesses should prioritise.",
    url: "https://www.mayankdigitallabs.in/blog/traditional-seo-vs-ai-seo-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Traditional SEO vs AI SEO India 2026: laptop displaying a search analytics dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Traditional SEO vs AI SEO India 2026",
    description:
      "Should you focus on traditional Google SEO or shift to AI SEO in 2026? Honest breakdown of what's changed and what Indian businesses should prioritise.",
    images: [
      "https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function TraditionalSeoVsAiSeoIndia2026Page() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "traditional-seo-vs-ai-seo-india-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

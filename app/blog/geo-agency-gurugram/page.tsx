import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "GEO Agency in Gurgaon: AI Search 2026",
  description:
    "Looking for a GEO agency in Gurgaon (Gurugram)? See how Generative Engine Optimization gets your business cited on ChatGPT, Gemini and Perplexity in 2026.",
  keywords: [
    "GEO agency gurugram",
    "generative engine optimization gurugram",
    "AI SEO agency gurugram",
    "chatgpt visibility gurugram",
    "AI search gurugram",
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/geo-agency-gurugram",
  },
  openGraph: {
    title: "GEO Agency in Gurgaon: AI Search Optimization 2026",
    description:
      "Looking for a GEO agency in Gurgaon (Gurugram)? See how Generative Engine Optimization gets your business cited on ChatGPT, Gemini and Perplexity in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/geo-agency-gurugram",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/7651562/pexels-photo-7651562.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "GEO agency in Gurugram: two business colleagues reviewing AI search strategy in a modern office",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GEO Agency in Gurgaon: AI Search Optimization 2026",
    description:
      "How a Gurugram GEO agency gets your brand cited on ChatGPT, Gemini, Perplexity, and Copilot in 2026. Process, pricing, and real client results inside.",
    images: [
      "https://images.pexels.com/photos/7651562/pexels-photo-7651562.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function GeoAgencyGurugramPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "geo-agency-gurugram.html"),
    "utf8",
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

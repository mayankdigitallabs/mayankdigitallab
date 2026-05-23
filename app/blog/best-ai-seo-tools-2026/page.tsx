import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Best AI SEO Tools 2026: Top 10 Free & Paid Compared",
  description:
    "Best AI SEO tools 2026 — top 10 platforms compared for rank tracking, content writing, and audits. USD pricing, free plans, and how to pick the right tool.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/best-ai-seo-tools-2026",
  },
  openGraph: {
    title: "Best AI SEO Tools 2026: Top 10 Free & Paid Compared",
    description:
      "Best AI SEO tools 2026 — top 10 platforms compared for rank tracking, content writing, and audits. USD pricing, free plans, and how to pick the right tool.",
    url: "https://www.mayankdigitallabs.in/blog/best-ai-seo-tools-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "best ai seo tools 2026 — laptop showing SEO ranking dashboard and keyword data",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best AI SEO Tools 2026: Top 10 Free & Paid Compared",
    description:
      "Top 10 AI SEO tools for 2026 — rank tracking, content optimisation, audits, and keyword research. USD pricing and free plan details.",
    images: [
      "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BestAiSeoToolsPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "best-ai-seo-tools-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

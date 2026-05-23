import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Sales Automation Tools 2026: Top 6 Compared",
  description:
    "AI sales automation tools 2026 — top 6 platforms compared with USD pricing. Close deals 3x faster with smart lead scoring, follow-ups, and pipeline forecasts.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-sales-automation-tools-2026",
  },
  openGraph: {
    title: "AI Sales Automation Tools 2026: Top 6 Compared",
    description:
      "AI sales automation tools 2026 — top 6 platforms compared with USD pricing. Close deals 3x faster with smart lead scoring, follow-ups, and pipeline forecasts.",
    url: "https://www.mayankdigitallabs.in/blog/ai-sales-automation-tools-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "ai sales automation tools — sales team reviewing AI-powered pipeline forecasts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Sales Automation Tools 2026: Top 6 Compared",
    description:
      "Top 6 AI sales automation tools 2026 — close 3x more deals with USD pricing breakdown.",
    images: [
      "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiSalesAutomationToolsPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-sales-automation-tools-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

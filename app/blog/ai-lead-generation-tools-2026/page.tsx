import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Lead Generation Tools 2026: Top 7 Compared",
  description:
    "AI lead generation tools 2026 — top 7 platforms compared with USD pricing, what each tool does best, and how to pick the right one for your small business.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-lead-generation-tools-2026",
  },
  openGraph: {
    title: "AI Lead Generation Tools 2026: Top 7 Compared",
    description:
      "AI lead generation tools 2026 — top 7 platforms compared with USD pricing, what each tool does best, and how to pick the right one for your small business.",
    url: "https://www.mayankdigitallabs.in/blog/ai-lead-generation-tools-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "ai lead generation tools — sales team reviewing AI-generated lead pipeline on screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Lead Generation Tools 2026: Top 7 Compared",
    description:
      "Top 7 AI lead generation tools compared — what each tool does, USD pricing, and how to pick the right one for your business.",
    images: [
      "https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiLeadGenerationToolsPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-lead-generation-tools-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

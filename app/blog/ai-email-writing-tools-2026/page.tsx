import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Email Writing Tools 2026: Top 5 Compared",
  description:
    "AI email writing tools 2026 — top 5 platforms compared for marketing, cold outreach, and customer support emails. USD pricing, free plans, and best use cases.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-email-writing-tools-2026",
  },
  openGraph: {
    title: "AI Email Writing Tools 2026: Top 5 Compared",
    description:
      "AI email writing tools 2026 — top 5 platforms compared for marketing, cold outreach, and customer support emails. USD pricing, free plans, and best use cases.",
    url: "https://www.mayankdigitallabs.in/blog/ai-email-writing-tools-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/4348404/pexels-photo-4348404.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "ai email writing tools — laptop screen with AI email composer suggesting subject lines",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Email Writing Tools 2026: Top 5 Compared",
    description:
      "Top 5 AI email writing tools — marketing, cold outreach, and support emails with USD pricing.",
    images: [
      "https://images.pexels.com/photos/4348404/pexels-photo-4348404.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiEmailWritingToolsPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-email-writing-tools-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Cost for Small Business 2026: Budget Breakdown",
  description:
    "AI cost for small business 2026 — real budget breakdown for content, sales, support, automation. USD pricing tiers, free options, and hidden costs revealed.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-cost-small-business-2026",
  },
  openGraph: {
    title: "AI Cost for Small Business 2026: Budget Breakdown",
    description:
      "AI cost for small business 2026 — real budget breakdown for content, sales, support, automation. USD pricing tiers, free options, and hidden costs revealed.",
    url: "https://www.mayankdigitallabs.in/blog/ai-cost-small-business-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "ai cost small business — laptop and calculator on desk planning AI tool budget",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Cost for Small Business 2026: Budget Breakdown",
    description:
      "Realistic AI cost breakdown for small businesses — pricing tiers, free options, and hidden costs in 2026.",
    images: [
      "https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiCostSmallBusinessPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-cost-small-business-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

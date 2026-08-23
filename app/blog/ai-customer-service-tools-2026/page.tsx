import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Customer Service Tools 2026",
  description:
    "AI customer service tools 2026 - top 6 platforms compared for SMBs and startups. USD pricing, key features, free plans, and how to pick the right tool fast.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-customer-service-tools-2026",
  },
  openGraph: {
    title: "AI Customer Service Tools 2026: Top 6 Compared",
    description:
      "AI customer service tools 2026 - top 6 platforms compared for SMBs and startups. USD pricing, key features, free plans, and how to pick the right tool fast.",
    url: "https://www.mayankdigitallabs.in/blog/ai-customer-service-tools-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/5439155/pexels-photo-5439155.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "ai customer service tools - support agent at laptop with AI assistant dashboard on screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Customer Service Tools 2026: Top 6 Compared",
    description:
      "AI customer service tools 2026 - top 6 platforms compared for SMBs and startups. USD pricing, key features, free plans, and how to pick the right tool fast.",
    images: [
      "https://images.pexels.com/photos/5439155/pexels-photo-5439155.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiCustomerServiceToolsPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-customer-service-tools-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

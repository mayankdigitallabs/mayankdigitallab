import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Marketing Automation for Small Business: Guide 2026",
  description:
    "AI marketing automation for small business 2026 — which marketing tasks to automate, top 6 tools with USD pricing, setup steps, save 15+ hours a week.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-marketing-automation-small-business-2026",
  },
  openGraph: {
    title: "AI Marketing Automation for Small Business: Guide 2026",
    description:
      "AI marketing automation for small business 2026 — which marketing tasks to automate, top 6 tools with USD pricing, setup steps, save 15+ hours a week.",
    url: "https://www.mayankdigitallabs.in/blog/ai-marketing-automation-small-business-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "ai marketing automation small business — team reviewing automated marketing workflow on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Marketing Automation for Small Business: Guide 2026",
    description:
      "Top 6 AI marketing automation tools compared, what to automate first, and how to save 15+ hours every week.",
    images: [
      "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiMarketingAutomationSmallBusinessPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "ai-marketing-automation-small-business-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

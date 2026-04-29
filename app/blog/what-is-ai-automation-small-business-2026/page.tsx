import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "What is AI Automation for Small Business? Complete Guide 2026 — Mayank Digital Labs",
  description: "AI automation for small business explained simply. Learn what it is, which tasks it automates, the best free tools, and how to start saving 10+ hours per week in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/what-is-ai-automation-small-business-2026",
  },
  openGraph: {
    title: "What is AI Automation for Small Business? Complete Guide 2026",
    description: "AI automation for small business explained simply. Learn what it is, which tasks it automates, the best free tools, and how to start saving 10+ hours per week in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/what-is-ai-automation-small-business-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/8386423/pexels-photo-8386423.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "ai automation small business — AI workflow connecting business tools automatically",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What is AI Automation for Small Business? Complete Guide 2026",
    description: "Learn what AI automation is, which tasks to automate, and how to start saving 10+ hours/week.",
    images: ["https://images.pexels.com/photos/8386423/pexels-photo-8386423.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function WhatIsAiAutomationSmallBusinessPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "what-is-ai-automation-small-business-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

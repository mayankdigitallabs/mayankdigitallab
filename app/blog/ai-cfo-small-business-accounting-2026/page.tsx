import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI CFO: Replace Accountants 2026",
  description:
    "Can AI replace your accountant in 2026? Compare Bench, Pilot, and QuickBooks AI - what they automate, what they miss, and how much small businesses save.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-cfo-small-business-accounting-2026",
  },
  openGraph: {
    title: "AI CFO for Small Business: Replace Accountants?",
    description:
      "Can AI replace your accountant in 2026? Compare Bench, Pilot, and QuickBooks AI - what they automate, what they miss, and how much small businesses save.",
    url: "https://www.mayankdigitallabs.in/blog/ai-cfo-small-business-accounting-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "AI CFO small business accounting 2026 - financial dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI CFO for Small Business: Replace Accountants?",
    description:
      "Can AI replace your accountant in 2026? Compare Bench, Pilot, and QuickBooks AI - what they automate, what they miss, and how much small businesses save.",
    images: [
      "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogAiCfoPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "ai-cfo-small-business-accounting-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

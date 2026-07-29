import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Notion for Beginners: 2026 Guide",
  description: "New to Notion? This 2026 beginner guide shows you how to set up your workspace in 10 minutes, choose the right plan, and use Notion AI without wasting money.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/notion-complete-guide-2026",
  },
  openGraph: {
    title: "Notion for Beginners 2026: Setup, Plans & Notion AI",
    description: "New to Notion? This 2026 beginner guide shows you how to set up your workspace in 10 minutes, choose the right plan, and use Notion AI without wasting money.",
    url: "https://www.mayankdigitallabs.in/blog/notion-complete-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Notion AI features and updates 2026: laptop workspace for productivity setup",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Notion for Beginners 2026: Setup, Plans & Notion AI",
    description: "New to Notion? This 2026 beginner guide shows you how to set up your workspace in 10 minutes, choose the right plan, and use Notion AI without wasting money.",
    images: [
      "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function NotionCompleteGuide2026Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "notion-complete-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

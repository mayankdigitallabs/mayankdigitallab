import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Notion AI Features & Updates 2026",
  description: "Notion 2026 — new AI features, database automation, tabs, pricing changes, and top alternatives. Set up Notion fast and get the most from its new AI tools.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/notion-complete-guide-2026",
  },
  openGraph: {
    title: "Notion AI Features, Pricing & Updates 2026 — Full Guide",
    description: "Notion 2026 — new AI features, database automation, tabs, pricing changes, and top alternatives. Set up Notion fast and get the most from its new AI tools.",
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
    title: "Notion AI Features, Pricing & Updates 2026 — Full Guide",
    description: "Notion 2026 — new AI features, database automation, tabs, pricing changes, and top alternatives. Set up Notion fast and get the most from its new AI tools.",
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

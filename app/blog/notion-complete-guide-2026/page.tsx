import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Notion Complete Guide 2026: Setup, AI & Alternatives",
  description: "Notion complete guide 2026: set up Notion, understand free vs paid plans, use AI features, and discover top alternatives. All explained in plain English.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/notion-complete-guide-2026",
  },
  openGraph: {
    title: "Notion Complete Guide 2026: Setup, AI & Alternatives",
    description: "Notion complete guide 2026: set up Notion, understand free vs paid plans, use AI features, and discover top alternatives. All explained in plain English.",
    url: "https://www.mayankdigitallabs.in/blog/notion-complete-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Notion complete guide 2026: notebook and laptop on a clean desk workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Notion Complete Guide 2026: Setup, AI & Alternatives",
    description: "Notion complete guide 2026: set up Notion, understand free vs paid plans, use AI features, and discover top alternatives. All explained in plain English.",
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

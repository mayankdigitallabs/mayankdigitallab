import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Quality Control Manufacturing Guide",
  description: "AI quality control cameras detect defects invisible to human eyes at 3,000 parts per minute. How Indian manufacturers use machine vision to cut rejection rates.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-quality-control-manufacturing-2026" },
  openGraph: {
    title: "AI Quality Control: Cameras Seeing What Eyes Miss",
    description: "AI quality control cameras detect defects invisible to human eyes at 3,000 parts per minute. How Indian manufacturers use machine vision to cut rejection rates.",
    url: "https://www.mayankdigitallabs.in/blog/ai-quality-control-manufacturing-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3825573/pexels-photo-3825573.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI quality control machine vision manufacturing" }],
  },
  twitter: { card: "summary_large_image", title: "AI Quality Control: Cameras Seeing What Eyes Miss", description: "AI quality control cameras detect defects invisible to human eyes at 3,000 parts per minute. How Indian manufacturers use machine vision to cut rejection rates.", images: ["https://images.pexels.com/photos/3825573/pexels-photo-3825573.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-quality-control-manufacturing-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

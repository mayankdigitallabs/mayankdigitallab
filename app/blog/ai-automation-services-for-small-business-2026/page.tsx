import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Automation Services for Small Business: What to Automate First in 2026",
  description: "AI automation services for small businesses in 2026: top workflows to automate first, expected ROI, setup costs, and implementation roadmap.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-automation-services-for-small-business-2026" },
  openGraph: {
    title: "AI Automation Services for Small Business: What to Automate First in 2026",
    description: "AI automation services for small businesses in 2026: top workflows to automate first, expected ROI, setup costs, and implementation roadmap.",
    url: "https://www.mayankdigitallabs.in/blog/ai-automation-services-for-small-business-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI Automation Services for Small Business: What to Automate First in 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation Services for Small Business: What to Automate First in 2026",
    description: "AI automation services for small businesses in 2026: top workflows to automate first, expected ROI, setup costs, and implementation roadmap.",
    images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-automation-services-for-small-business-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

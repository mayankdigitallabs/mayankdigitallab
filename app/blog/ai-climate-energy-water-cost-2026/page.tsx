import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Climate Energy Water Cost 2026",
  description: "AI data centres consume massive energy and water. Learn how much power ChatGPT uses per query, AI's carbon footprint in 2026, and what tech companies are doing about it.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-climate-energy-water-cost-2026" },
  openGraph: {
    title: "AI's Hidden Environmental Cost: Energy, Water and Carbon in 2026",
    description: "AI data centres consume massive energy and water. Learn how much power ChatGPT uses per query, AI's carbon footprint in 2026, and what tech companies are doing about it.",
    url: "https://www.mayankdigitallabs.in/blog/ai-climate-energy-water-cost-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2559941/pexels-photo-2559941.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI energy water climate cost" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI's Hidden Environmental Cost: Energy, Water and Carbon in 2026",
    description: "AI data centres consume massive energy and water. Learn how much power ChatGPT uses per query, AI's carbon footprint in 2026, and what tech companies are doing about it.",
    images: ["https://images.pexels.com/photos/2559941/pexels-photo-2559941.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-climate-energy-water-cost-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

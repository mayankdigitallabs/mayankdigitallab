import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Scholarship Finder India 2026",
  description: "AI scholarship finder tools match Indian students to right scholarships instantly. How to find NSP, AICTE, and private scholarships using AI for free in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-scholarship-finder-students-2026" },
  openGraph: {
    title: "AI Scholarship Finder: Get Matched in Seconds",
    description: "AI scholarship finder tools match Indian students to right scholarships instantly. How to find NSP, AICTE, and private scholarships using AI for free in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-scholarship-finder-students-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/5905440/pexels-photo-5905440.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI scholarship finder Indian students funding" }],
  },
  twitter: { card: "summary_large_image", title: "AI Scholarship Finder: Get Matched in Seconds", description: "60% of eligible Indian students miss scholarships they qualify for. AI scholarship finders solve this in 3 minutes vs 10 hours of manual browsing.", images: ["https://images.pexels.com/photos/5905440/pexels-photo-5905440.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-scholarship-finder-students-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

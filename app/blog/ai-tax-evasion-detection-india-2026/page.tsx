import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Tax Evasion Detection India 2026",
  description: "AI tax evasion detection helps India's IT department find hidden income, fake GST bills, and shell companies automatically. What business owners must know.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-tax-evasion-detection-india-2026" },
  openGraph: {
    title: "AI Tax Evasion: How IT Dept Catches You Now",
    description: "AI tax evasion detection helps India's IT department find hidden income, fake GST bills, and shell companies automatically. What business owners must know.",
    url: "https://www.mayankdigitallabs.in/blog/ai-tax-evasion-detection-india-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4386367/pexels-photo-4386367.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI tax evasion detection India IT department" }],
  },
  twitter: { card: "summary_large_image", title: "AI Tax Evasion: How IT Dept Catches You Now", description: "Project Insight cross-checks your income against 60+ data sources. How India's AI tax detection system works and what triggers a notice.", images: ["https://images.pexels.com/photos/4386367/pexels-photo-4386367.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-tax-evasion-detection-india-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Pathology: Robots Reading Blood Reports",
  description: "AI pathology systems now read blood reports, tissue slides, and lab results faster than human pathologists. Learn how machine learning is transforming diagnostics in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-pathology-blood-report-analysis-2026",
  },
  openGraph: {
    title: "AI Pathology: How Robots Are Reading Your Blood Reports",
    description: "AI pathology systems now read blood reports, tissue slides, and lab results faster than human pathologists. Learn how machine learning is transforming diagnostics in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-pathology-blood-report-analysis-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/5726560/pexels-photo-5726560.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "AI pathology - laboratory blood report analysis",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Pathology: How Robots Are Reading Your Blood Reports",
    description: "AI pathology systems now read blood reports, tissue slides, and lab results faster than human pathologists. Learn how machine learning is transforming diagnostics.",
    images: ["https://images.pexels.com/photos/5726560/pexels-photo-5726560.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-pathology-blood-report-analysis-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

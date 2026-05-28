import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Heart Attack Prediction Guide",
  description: "AI can now predict heart attacks before symptoms appear. Discover how machine learning reads ECGs, wearables, and biomarkers to detect cardiac risk in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-heart-attack-prediction-2026",
  },
  openGraph: {
    title: "AI Diagnosing Heart Attacks Before They Happen",
    description: "AI can now predict heart attacks before symptoms appear. Discover how machine learning reads ECGs, wearables, and biomarkers to detect cardiac risk in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-heart-attack-prediction-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/4386340/pexels-photo-4386340.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "AI heart attack prediction - cardiac monitoring system",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Diagnosing Heart Attacks Before They Happen",
    description: "AI can now predict heart attacks before symptoms appear. Discover how machine learning reads ECGs, wearables, and biomarkers to detect cardiac risk in 2026.",
    images: ["https://images.pexels.com/photos/4386340/pexels-photo-4386340.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-heart-attack-prediction-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

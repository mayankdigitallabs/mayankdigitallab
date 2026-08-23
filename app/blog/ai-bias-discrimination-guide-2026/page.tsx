import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Bias Discrimination Guide 2026",
  description: "AI bias causes discrimination in hiring, lending, and healthcare decisions. Learn how training data creates unfair algorithms and what regulators are doing.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-bias-discrimination-guide-2026" },
  openGraph: {
    title: "AI Bias and Discrimination: How Algorithms Can Be Unfair in 2026",
    description: "AI bias causes discrimination in hiring, lending, and healthcare decisions. Learn how training data creates unfair algorithms and what regulators are doing.",
    url: "https://www.mayankdigitallabs.in/blog/ai-bias-discrimination-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/29337507/pexels-photo-29337507.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI bias discrimination guide" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Bias and Discrimination: How Algorithms Can Be Unfair in 2026",
    description: "AI bias causes discrimination in hiring, lending, and healthcare decisions. Learn how training data creates unfair algorithms and what regulators are doing.",
    images: ["https://images.pexels.com/photos/29337507/pexels-photo-29337507.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-bias-discrimination-guide-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

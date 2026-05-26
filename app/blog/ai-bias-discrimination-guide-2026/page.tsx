import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Bias Discrimination Guide 2026",
  description: "AI bias causes discrimination in hiring, lending, and healthcare. Learn how training data creates unfair algorithms, real cases, and what regulators are doing about it.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-bias-discrimination-guide-2026" },
  openGraph: {
    title: "AI Bias and Discrimination: How Algorithms Can Be Unfair in 2026",
    description: "AI bias causes discrimination in hiring, lending, and healthcare. Learn how training data creates unfair algorithms, real cases, and what regulators are doing about it.",
    url: "https://www.mayankdigitallabs.in/blog/ai-bias-discrimination-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI bias discrimination guide" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Bias and Discrimination: How Algorithms Can Be Unfair in 2026",
    description: "AI bias causes discrimination in hiring, lending, and healthcare. Learn how training data creates unfair algorithms, real cases, and what regulators are doing about it.",
    images: ["https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-bias-discrimination-guide-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Slop: Fake Internet Content 2026",
  description: "AI slop is low-quality AI-generated content flooding Google, social media, and the web. Learn what it is, how to spot it, and why it's a growing problem for readers.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-slop-fake-internet-content-2026" },
  openGraph: {
    title: "AI Slop: The Flood of Fake AI Content Ruining the Internet",
    description: "AI slop is low-quality AI-generated content flooding Google, social media, and the web. Learn what it is, how to spot it, and why it's a growing problem for readers.",
    url: "https://www.mayankdigitallabs.in/blog/ai-slop-fake-internet-content-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/5081915/pexels-photo-5081915.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI slop fake internet content" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Slop: The Flood of Fake AI-Generated Content in 2026",
    description: "AI slop is low-quality AI-generated content flooding Google, social media, and the web. Learn what it is, how to spot it, and why it's a growing problem for readers.",
    images: ["https://images.pexels.com/photos/5081915/pexels-photo-5081915.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-slop-fake-internet-content-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

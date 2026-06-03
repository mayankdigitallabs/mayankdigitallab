import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Vibe Coding: Build Apps With AI 2026",
  description: "Vibe coding lets anyone build real apps by describing what they want in plain English. Learn the best tools - Cursor, Bolt.new, v0.dev, Replit - and how to start today in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/vibe-coding-no-code-ai-apps-2026" },
  openGraph: {
    title: "Vibe Coding 2026: Build Apps Without Code",
    description: "Vibe coding lets anyone build real apps by describing what they want in plain English. Learn the best tools - Cursor, Bolt.new, v0.dev, Replit - and how to start today in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/vibe-coding-no-code-ai-apps-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/5473258/pexels-photo-5473258.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "vibe coding 2026 - non-programmer building an app with AI tools" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vibe Coding 2026: Build Apps Without Code",
    description: "Vibe coding lets anyone build real apps by describing what they want in plain English. Learn the best tools - Cursor, Bolt.new, v0.dev, Replit - and how to start today in 2026.",
    images: ["https://images.pexels.com/photos/5473258/pexels-photo-5473258.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "vibe-coding-no-code-ai-apps-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

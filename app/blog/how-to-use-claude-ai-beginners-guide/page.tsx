import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How to Use Claude AI: A Beginner Guide",
  description:
    "How to use Claude AI in 2026: account setup, chat basics, prompt patterns, projects, file uploads, image input. Beginner's guide for non-technical users.",
  keywords: [
    "how to use claude ai",
    "claude ai beginner guide",
    "claude ai tutorial",
    "claude.ai how to use",
    "claude for beginners",
  ],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/how-to-use-claude-ai-beginners-guide" },
  openGraph: {
    title: "How to Use Claude AI: Complete Beginner's Guide",
    description: "How to use Claude AI in 2026: account setup, chat basics, prompt patterns, projects, file uploads, image input. Beginner's guide for non-technical users.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-use-claude-ai-beginners-guide",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/5793947/pexels-photo-5793947.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Beginner workspace with laptop, learning how to use Claude AI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Use Claude AI Beginner Guide 2026",
    description: "How to use Claude AI in 2026: account setup, chat basics, prompt patterns, projects, file uploads, image input. Beginner's guide for non-technical users.",
    images: ["https://images.pexels.com/photos/5793947/pexels-photo-5793947.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "how-to-use-claude-ai-beginners-guide.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Agents Explained 2026",
  description: "AI agents work autonomously — booking appointments, writing code, managing emails. Learn how they differ from chatbots, how they work, and which industries deploy them in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-agents-explained-2026" },
  openGraph: {
    title: "AI Agents 2026: How the Invisible Web Works",
    description: "AI agents work autonomously — booking appointments, writing code, managing emails. Learn how they differ from chatbots, how they work, and which industries deploy them in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-agents-explained-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/9786234/pexels-photo-9786234.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI agents working autonomously — robots and automation in 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Agents 2026: How the Invisible Web Works",
    description: "AI agents work autonomously — booking appointments, writing code, managing emails. Learn how they differ from chatbots, how they work, and which industries deploy them in 2026.",
    images: ["https://images.pexels.com/photos/9786234/pexels-photo-9786234.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-agents-explained-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

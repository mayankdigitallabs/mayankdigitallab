import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Scriptwriting in Bollywood 2026",
  description: "AI scriptwriting tools help Bollywood writers generate story ideas, dialogue, and plot outlines. How Indian filmmakers use AI and what it means for writers.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-scriptwriting-bollywood-2026" },
  openGraph: {
    title: "AI Scriptwriting: Bollywood's New Story Generator",
    description: "AI scriptwriting tools help Bollywood writers generate story ideas, dialogue, and plot outlines. How Indian filmmakers use AI and what it means for writers.",
    url: "https://www.mayankdigitallabs.in/blog/ai-scriptwriting-bollywood-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI scriptwriting Bollywood film story development" }],
  },
  twitter: { card: "summary_large_image", title: "AI Scriptwriting: Bollywood's New Story Generator", description: "43% of Indian OTT writers already use AI tools. How Bollywood is quietly adopting AI for scripts and what it means for writers.", images: ["https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-scriptwriting-bollywood-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

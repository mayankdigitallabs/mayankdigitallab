import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Twins AI Guide 2026",
  description: "Digital twins are AI virtual replicas of real people, cities & factories. Discover how they work, who builds them, and why your city may have one now.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-twins-ai-guide-2026" },
  openGraph: {
    title: "Digital Twins: AI's Virtual Copy of the World 2026",
    description: "Digital twins are AI virtual replicas of real people, cities & factories. Discover how they work, who builds them, and why your city may have one now.",
    url: "https://www.mayankdigitallabs.in/blog/digital-twins-ai-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3862131/pexels-photo-3862131.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "digital twin AI 2026 - virtual replica of city and factory on screen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Twins: AI's Virtual Copy of the World 2026",
    description: "Digital twins are AI virtual replicas of real people, cities & factories. Discover how they work, who builds them, and why your city may have one now.",
    images: ["https://images.pexels.com/photos/3862131/pexels-photo-3862131.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-twins-ai-guide-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

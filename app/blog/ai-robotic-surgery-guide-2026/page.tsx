import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Robotic Surgery Explained",
  description: "AI-guided robotic surgery gives surgeons superhuman precision inside the human body. Explore how da Vinci, Hugo, and next-gen AI surgical systems work and what they mean for patients.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-robotic-surgery-guide-2026",
  },
  openGraph: {
    title: "AI Robotic Surgery: The Surgeon's Hands Guided by Algorithms",
    description: "AI-guided robotic surgery gives surgeons superhuman precision inside the human body. Explore how da Vinci, Hugo, and next-gen AI surgical systems work and what they mean for patients.",
    url: "https://www.mayankdigitallabs.in/blog/ai-robotic-surgery-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/4225920/pexels-photo-4225920.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "AI robotic surgery system in operating theatre",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Robotic Surgery: The Surgeon's Hands Guided by Algorithms",
    description: "AI-guided robotic surgery gives surgeons superhuman precision. Explore how da Vinci, Hugo, and AI surgical systems work and what they mean for patients.",
    images: ["https://images.pexels.com/photos/4225920/pexels-photo-4225920.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-robotic-surgery-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

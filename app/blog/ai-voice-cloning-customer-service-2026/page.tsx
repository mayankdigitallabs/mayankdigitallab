import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Voice Cloning in Customer Service",
  description: "That customer support voice sounds real — because it is. AI voice cloning recreates human voices in real time. Here's how it works, who uses it, and what it means for India.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-voice-cloning-customer-service-2026" },
  openGraph: {
    title: "AI Voice Cloning in Customer Service 2026",
    description: "That customer support voice sounds real — because it is. AI voice cloning recreates human voices in real time. Here's how it works, who uses it, and what it means for India.",
    url: "https://www.mayankdigitallabs.in/blog/ai-voice-cloning-customer-service-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/7679822/pexels-photo-7679822.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI voice cloning customer service 2026 — AI recreating human voices for support calls" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Voice Cloning in Customer Service 2026",
    description: "That customer support voice sounds real — because it is. AI voice cloning recreates human voices in real time. Here's how it works, who uses it, and what it means for India.",
    images: ["https://images.pexels.com/photos/7679822/pexels-photo-7679822.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-voice-cloning-customer-service-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Scam Calls Voice Cloning 2026",
  description: "AI voice cloning scams are surging in India and globally. Learn how criminals clone voices, real cases, and 7 ways to protect your family from fake emergency calls.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-scam-calls-voice-cloning-2026",
  },
  openGraph: {
    title: "AI Scam Calls & Voice Cloning 2026: How to Stay Safe",
    description: "AI voice cloning scams are surging in India and globally. Learn how criminals clone voices, real cases, and 7 ways to protect your family from fake emergency calls.",
    url: "https://www.mayankdigitallabs.in/blog/ai-scam-calls-voice-cloning-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/6964369/pexels-photo-6964369.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "AI voice cloning scam call 2026 - person receiving fraudulent AI-generated call",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Scam Calls & Voice Cloning 2026: How to Stay Safe",
    description: "AI voice cloning scams are surging in India and globally. Learn how criminals clone voices, real cases, and 7 ways to protect your family from fake emergency calls.",
    images: ["https://images.pexels.com/photos/6964369/pexels-photo-6964369.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogAiScamCallsPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-scam-calls-voice-cloning-2026.html"), "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

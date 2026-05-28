import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Mental Health Voice Detection",
  description: "AI can now detect depression, anxiety, and PTSD from voice patterns with up to 80% accuracy. Learn how voice analysis AI is changing mental health screening and why it matters for India.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-mental-health-voice-depression-2026",
  },
  openGraph: {
    title: "AI Detecting Depression and Mental Health from Your Voice",
    description: "AI can now detect depression, anxiety, and PTSD from voice patterns with up to 80% accuracy. Learn how voice analysis AI is changing mental health screening.",
    url: "https://www.mayankdigitallabs.in/blog/ai-mental-health-voice-depression-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3808803/pexels-photo-3808803.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "AI detecting depression from voice - mental health prediction",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Detecting Depression and Mental Health from Your Voice",
    description: "AI detects depression, anxiety, and PTSD from voice with up to 80% accuracy. Learn how voice analysis AI is changing mental health screening.",
    images: ["https://images.pexels.com/photos/3808803/pexels-photo-3808803.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-mental-health-voice-depression-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

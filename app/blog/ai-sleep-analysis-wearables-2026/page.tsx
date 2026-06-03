import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Sleep Analysis Guide 2026",
  description: "AI sleep analysis in 2026 can predict burnout, mental health risks, and early Alzheimer's from your wearable. Learn what Oura, Apple Watch, Fitbit, and Garmin track - and who sees it.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-sleep-analysis-wearables-2026" },
  openGraph: {
    title: "AI Sleep Analysis: What Wearables Track in 2026",
    description: "AI sleep analysis in 2026 can predict burnout, mental health risks, and early Alzheimer's from your wearable. Learn what Oura, Apple Watch, Fitbit, and Garmin track - and who sees it.",
    url: "https://www.mayankdigitallabs.in/blog/ai-sleep-analysis-wearables-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI sleep analysis 2026 - wearable device tracking sleep and brain waves" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Sleep Analysis: What Wearables Track in 2026",
    description: "AI sleep analysis in 2026 can predict burnout, mental health risks, and early Alzheimer's from your wearable. Learn what Oura, Apple Watch, Fitbit, and Garmin track - and who sees it.",
    images: ["https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-sleep-analysis-wearables-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

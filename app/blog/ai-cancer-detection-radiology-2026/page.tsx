import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Cancer Detection 2026",
  description: "AI detects breast and lung cancer 40% earlier than radiologists. See how Google LYNA, Paige AI, and Niramai are transforming cancer screening globally.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-cancer-detection-radiology-2026",
  },
  openGraph: {
    title: "AI Cancer Detection 2026: 40% Earlier Than Doctors",
    description: "AI detects breast and lung cancer 40% earlier than radiologists. See how Google LYNA, Paige AI, and Niramai are transforming cancer screening globally.",
    url: "https://www.mayankdigitallabs.in/blog/ai-cancer-detection-radiology-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "AI cancer detection 2026 — AI scanning MRI for early cancer diagnosis",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Cancer Detection 2026: 40% Earlier Than Doctors",
    description: "AI detects breast and lung cancer 40% earlier than radiologists. See how Google LYNA, Paige AI, and Niramai are transforming cancer screening globally.",
    images: ["https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogAiCancerDetectionPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-cancer-detection-radiology-2026.html"), "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

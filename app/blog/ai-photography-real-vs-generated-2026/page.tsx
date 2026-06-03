import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Photography Real vs AI 2026",
  description: "How to tell AI-generated photos from real ones in 2026 - detection tools, common visual tells, deepfake services, and why it matters for news and journalism.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-photography-real-vs-generated-2026",
  },
  openGraph: {
    title: "AI Photography: Real vs AI-Generated Photos 2026",
    description: "How to tell AI-generated photos from real ones in 2026 - detection tools, common visual tells, deepfake services, and why it matters for news and journalism.",
    url: "https://www.mayankdigitallabs.in/blog/ai-photography-real-vs-generated-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/1983037/pexels-photo-1983037.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Real vs AI-generated photography comparison 2026",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Photography: Real vs AI-Generated Photos 2026",
    description: "How to tell AI-generated photos from real ones in 2026 - detection tools, common visual tells, deepfake services, and why it matters for news and journalism.",
    images: ["https://images.pexels.com/photos/1983037/pexels-photo-1983037.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogAiPhotographyPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-photography-real-vs-generated-2026.html"), "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

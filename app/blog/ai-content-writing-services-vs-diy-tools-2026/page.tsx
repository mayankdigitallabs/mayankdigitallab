import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Content Writing vs DIY Tools 2026",
  description:
    "AI content writing services vs DIY AI tools 2026 - cost, quality, speed, and time compared. Find which option saves you the most for your business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-content-writing-services-vs-diy-tools-2026",
  },
  openGraph: {
    title: "AI Content Writing Services vs DIY Tools 2026",
    description:
      "AI content writing services vs DIY AI tools 2026 - cost, quality, speed, and time compared. Find which option saves you the most for your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-content-writing-services-vs-diy-tools-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "ai content writing services vs diy tools - laptop writing blog content with AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Content Writing Services vs DIY Tools 2026",
    description:
      "AI content writing services vs DIY AI tools 2026 - cost, quality, speed, and time compared. Find which option saves you the most for your business in 2026.",
    images: [
      "https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiContentWritingServicesVsDiyToolsPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "ai-content-writing-services-vs-diy-tools-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

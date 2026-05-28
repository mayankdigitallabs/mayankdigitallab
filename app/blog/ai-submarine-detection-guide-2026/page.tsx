import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Submarine Detection Guide",
  description: "AI submarine detection uses sonar machine learning, satellite data, and acoustic AI to find hidden threats in deep oceans. See how navies deploy these systems.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-submarine-detection-guide-2026" },
  openGraph: {
    title: "AI Submarine Detection: Finding Hidden Threats in the Deep Ocean",
    description: "AI submarine detection uses sonar machine learning, satellite data, and acoustic AI to find hidden threats in deep oceans. See how navies deploy these systems.",
    url: "https://www.mayankdigitallabs.in/blog/ai-submarine-detection-guide-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1295138/pexels-photo-1295138.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI submarine detection deep ocean surveillance" }],
  },
  twitter: { card: "summary_large_image", title: "AI Submarine Detection: Finding Hidden Threats in the Deep Ocean", description: "AI uses sonar machine learning and satellite data to find submarines in deep ocean. See how navies deploy AI anti-submarine warfare.", images: ["https://images.pexels.com/photos/1295138/pexels-photo-1295138.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-submarine-detection-guide-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

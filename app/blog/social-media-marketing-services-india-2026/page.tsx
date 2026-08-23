import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Social Media Marketing India 2026",
  description: "Social media marketing services in India explained for 2026: package types, platform strategy, ad budgets, and real ROI benchmarks for growing brands online.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/social-media-marketing-services-india-2026" },
  openGraph: {
    title: "Social Media Marketing Services in India 2026: Packages and ROI Guide",
    description: "Social media marketing services in India explained for 2026: package types, platform strategy, ad budgets, and real ROI benchmarks for growing brands online.",
    url: "https://www.mayankdigitallabs.in/blog/social-media-marketing-services-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/16564263/pexels-photo-16564263.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Social Media Marketing Services in India 2026: Packages and ROI Guide" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Social Media Marketing Services in India 2026: Packages and ROI Guide",
    description: "Social media marketing services in India explained for 2026: package types, platform strategy, ad budgets, and real ROI benchmarks for growing brands online.",
    images: ["https://images.pexels.com/photos/16564263/pexels-photo-16564263.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "social-media-marketing-services-india-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

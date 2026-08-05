import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "SEO Services India 2026: Pricing Guide",
  description: "SEO services in India pricing guide for 2026: monthly retainers, deliverables, timelines, and how to choose the right SEO agency for real ROI.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/seo-services-india-pricing-guide-2026" },
  openGraph: {
    title: "SEO Services in India 2026: Pricing, Deliverables, and Timelines",
    description: "SEO services in India pricing guide for 2026: monthly retainers, deliverables, timelines, and how to choose the right SEO agency for real ROI.",
    url: "https://www.mayankdigitallabs.in/blog/seo-services-india-pricing-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "SEO Services in India 2026: Pricing, Deliverables, and Timelines" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Services in India 2026: Pricing, Deliverables, and Timelines",
    description: "SEO services in India pricing guide for 2026: monthly retainers, deliverables, timelines, and how to choose the right SEO agency for real ROI.",
    images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "seo-services-india-pricing-guide-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

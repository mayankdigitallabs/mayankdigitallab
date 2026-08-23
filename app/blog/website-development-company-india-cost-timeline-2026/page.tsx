import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Website Development Cost India 2026",
  description: "Website development company pricing in India for 2026: cost by website type, realistic delivery timelines, and a checklist to choose the right partner.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/website-development-company-india-cost-timeline-2026" },
  openGraph: {
    title: "Website Development Company in India: Cost and Timeline Guide 2026",
    description: "Website development company pricing in India for 2026: cost by website type, realistic delivery timelines, and a checklist to choose the right partner.",
    url: "https://www.mayankdigitallabs.in/blog/website-development-company-india-cost-timeline-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/38472818/pexels-photo-38472818.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Website Development Company in India: Cost and Timeline Guide 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development Company in India: Cost and Timeline Guide 2026",
    description: "Website development company pricing in India for 2026: cost by website type, realistic delivery timelines, and a checklist to choose the right partner.",
    images: ["https://images.pexels.com/photos/38472818/pexels-photo-38472818.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "website-development-company-india-cost-timeline-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

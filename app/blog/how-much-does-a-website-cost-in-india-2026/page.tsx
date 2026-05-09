import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Website Cost in India 2026: Pricing by Type, Features & Scope",
  description: "Website cost in India 2026 explained: pricing by business type, feature set, and tech stack with realistic budget ranges for startups and SMEs.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-much-does-a-website-cost-in-india-2026",
  },
  openGraph: {
    title: "Website Cost in India 2026: Pricing by Type, Features & Scope",
    description: "Website cost in India 2026 explained: pricing by business type, feature set, and tech stack with realistic budget ranges for startups and SMEs.",
    url: "https://www.mayankdigitallabs.in/blog/how-much-does-a-website-cost-in-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "website cost in India 2026 — laptop with web design on screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Cost in India 2026: Pricing by Type, Features & Scope",
    description: "Website cost in India 2026 explained: pricing by business type, feature set, and tech stack with realistic budget ranges for startups and SMEs.",
    images: ["https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function WebsiteCostIndiaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "how-much-does-a-website-cost-in-india-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

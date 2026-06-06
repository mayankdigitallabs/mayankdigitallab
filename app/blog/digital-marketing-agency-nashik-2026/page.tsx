import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Nashik 2026",
  description: "Digital marketing agency in Nashik for Sula winery brands, grape exporters, pharma firms and IT companies. SEO, Google Ads and AI automation tools in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-nashik-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Nashik 2026: SEO & Google Ads",
    description: "Digital marketing agency in Nashik for Sula winery brands, grape exporters, pharma firms and IT companies. SEO, Google Ads and AI automation tools in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-nashik-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184385/pexels-photo-3184385.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Nashik wine city grape exports pharma IT",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Nashik 2026: SEO & Google Ads",
    description: "Digital marketing agency in Nashik for Sula winery brands, grape exporters, pharma firms and IT companies. SEO, Google Ads and AI automation tools in 2026.",
    images: ["https://images.pexels.com/photos/3184385/pexels-photo-3184385.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function NashikPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-nashik-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

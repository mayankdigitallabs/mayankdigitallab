import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Local SEO Checklist for Small Business 2026: 25 Steps — Mayank Digital Labs",
  description: "Complete local SEO checklist for small business 2026. 25 actionable steps to rank on Google Maps, get more local customers, and beat competitors — free guide.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/local-seo-checklist-small-business-2026",
  },
  openGraph: {
    title: "Local SEO Checklist for Small Business 2026: 25 Steps to Rank on Google Maps",
    description: "Complete local SEO checklist for small business 2026. 25 actionable steps to rank on Google Maps, get more local customers, and beat competitors — free guide.",
    url: "https://www.mayankdigitallabs.in/blog/local-seo-checklist-small-business-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "local seo checklist small business — business owner checking google maps ranking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Local SEO Checklist for Small Business 2026: 25 Steps",
    description: "25 actionable local SEO steps to rank on Google Maps and get more local customers in 2026.",
    images: ["https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function LocalSeoChecklistPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "local-seo-checklist-small-business-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

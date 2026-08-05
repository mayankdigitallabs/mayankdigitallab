import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Deoghar 2026",
  description: "Digital marketing for Deoghar Baidyanath Dham hotels, AIIMS-area healthcare, religious tourism operators and SMBs. SEO and Google Ads to grow in 2026.",
  keywords: ["digital marketing agency Deoghar", "Baidyanath Dham tourism SEO", "AIIMS Deoghar healthcare", "Shravan Mela marketing", "Deoghar hotel SEO"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-deoghar-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Deoghar 2026: Religious Tourism and AIIMS SEO",
    description: "Digital marketing for Deoghar Baidyanath Dham hotels, AIIMS-area healthcare, religious tourism operators and SMBs. SEO and Google Ads to grow in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-deoghar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/33437390/pexels-photo-33437390.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Devotees walking together during a Hindu pilgrimage procession, representing Deoghar's Baidyanath Dham pilgrim economy" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Deoghar 2026", description: "Digital marketing for Deoghar Baidyanath Dham hotels, AIIMS healthcare and religious tourism. SEO for 2026.", images: ["https://images.pexels.com/photos/33437390/pexels-photo-33437390.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-deoghar-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

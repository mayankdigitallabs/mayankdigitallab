import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Panaji 2026",
  description: "Digital marketing for Panaji hotels, riverfront restaurants, retailers and hospitals in Goa's capital. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Panaji", "Panaji SEO agency", "Goa digital marketing", "Panaji tourism marketing", "Google Ads Panaji"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-panaji-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Panaji 2026",
    description: "Digital marketing for Panaji hotels, riverfront restaurants, retailers and hospitals in Goa's capital. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-panaji-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/12578932/pexels-photo-12578932.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Panaji Goa for tourism retail and hospitality businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Panaji 2026", description: "Digital marketing for Panaji hotels, riverfront restaurants, retailers and hospitals in Goa's capital. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/12578932/pexels-photo-12578932.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-panaji-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

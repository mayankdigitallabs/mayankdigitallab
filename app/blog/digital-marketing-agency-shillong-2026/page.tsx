import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Shillong 2026",
  description: "Digital marketing for Shillong colleges, hotels near Cherrapunji, cafes and retailers in Police Bazaar. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Shillong", "Shillong SEO agency", "Shillong tourism marketing", "Shillong education marketing", "Google Ads Shillong"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-shillong-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Shillong 2026",
    description: "Digital marketing for Shillong colleges, hotels near Cherrapunji, cafes and retailers in Police Bazaar. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-shillong-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2440021/pexels-photo-2440021.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Shillong Meghalaya for education tourism and Police Bazaar retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Shillong 2026", description: "Digital marketing for Shillong colleges, hotels near Cherrapunji, cafes and retailers in Police Bazaar. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/2440021/pexels-photo-2440021.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-shillong-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

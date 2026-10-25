import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Kohima 2026",
  description: "Digital marketing for Kohima hotels near Hornbill Festival, retailers, craft sellers and hospitals. SEO and Google Ads to grow your Nagaland business in 2026.",
  keywords: ["digital marketing agency Kohima", "Kohima SEO agency", "Hornbill Festival marketing", "Nagaland digital marketing", "Google Ads Kohima"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kohima-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Kohima 2026",
    description: "Digital marketing for Kohima hotels near Hornbill Festival, retailers, craft sellers and hospitals. SEO and Google Ads to grow your Nagaland business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kohima-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/30952518/pexels-photo-30952518.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Kohima Nagaland for tourism retail and craft businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Kohima 2026", description: "Digital marketing for Kohima hotels near Hornbill Festival, retailers, craft sellers and hospitals. SEO and Google Ads to grow your Nagaland business in 2026.", images: ["https://images.pexels.com/photos/30952518/pexels-photo-30952518.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-kohima-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Guwahati 2026",
  description: "Digital marketing for Guwahati traders, hospitals, IT firms and retailers serving the Northeast. SEO, Google Ads and automation to grow your business in 2026.",
  keywords: ["digital marketing agency Guwahati", "Guwahati SEO agency", "Northeast India digital marketing", "Guwahati healthcare marketing", "Google Ads Guwahati"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-guwahati-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Guwahati 2026",
    description: "Digital marketing for Guwahati traders, hospitals, IT firms and retailers serving the Northeast. SEO, Google Ads and automation to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-guwahati-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2098624/pexels-photo-2098624.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Guwahati Assam for Northeast trade healthcare and IT businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Guwahati 2026", description: "Digital marketing for Guwahati traders, hospitals, IT firms and retailers serving the Northeast. SEO, Google Ads and automation to grow your business in 2026.", images: ["https://images.pexels.com/photos/2098624/pexels-photo-2098624.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-guwahati-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

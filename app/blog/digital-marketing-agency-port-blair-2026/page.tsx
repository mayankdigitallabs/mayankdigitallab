import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Port Blair",
  description: "Digital marketing for Port Blair resorts, scuba and island-hopping operators, retailers and hospitals. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Port Blair", "Port Blair SEO agency", "Andaman tourism marketing", "Havelock scuba marketing", "Google Ads Port Blair"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-port-blair-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Port Blair 2026",
    description: "Digital marketing for Port Blair resorts, scuba and island-hopping operators, retailers and hospitals. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-port-blair-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/16912380/pexels-photo-16912380.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Port Blair Andaman Islands for scuba diving island tourism and resort businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Port Blair", description: "Digital marketing for Port Blair resorts, scuba and island-hopping operators, retailers and hospitals. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/16912380/pexels-photo-16912380.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-port-blair-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

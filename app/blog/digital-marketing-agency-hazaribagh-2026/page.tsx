import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Hazaribagh 2026",
  description: "Digital marketing for Hazaribagh coal vendors, coaching institutes, agri-traders and SMB brands. SEO and Google Ads to grow your Hazaribagh business in 2026.",
  keywords: ["digital marketing agency Hazaribagh", "CCL vendor marketing", "Hazaribagh coaching SEO", "Hazaribagh agri-trade", "SEO Jharkhand"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hazaribagh-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Hazaribagh 2026: Coal Belt and Coaching SEO",
    description: "Digital marketing for Hazaribagh coal vendors, coaching institutes, agri-traders and SMB brands. SEO and Google Ads to grow your Hazaribagh business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hazaribagh-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/34121475/pexels-photo-34121475.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Serene dense forest landscape in the Indian countryside, reflecting Hazaribagh's Chota Nagpur Plateau setting" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Hazaribagh 2026", description: "Digital marketing for Hazaribagh CCL vendors, coaching and agri-trade businesses. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/34121475/pexels-photo-34121475.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-hazaribagh-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

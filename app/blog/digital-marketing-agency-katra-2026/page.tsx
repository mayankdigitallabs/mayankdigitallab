import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Katra 2026",
  description: "Digital marketing for Katra hotels near the Vaishno Devi base camp, retailers and travel operators. SEO and Google Ads to grow your local business in 2026.",
  keywords: ["digital marketing agency Katra", "Katra SEO agency", "Vaishno Devi hotel marketing", "Vaishno Devi yatra marketing", "Google Ads Katra"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-katra-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Katra 2026",
    description: "Digital marketing for Katra hotels near the Vaishno Devi base camp, retailers and travel operators. SEO and Google Ads to grow your local business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-katra-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/13689045/pexels-photo-13689045.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Katra Jammu Kashmir for Vaishno Devi pilgrimage hospitality and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Katra 2026", description: "Digital marketing for Katra hotels near the Vaishno Devi base camp, retailers and travel operators. SEO and Google Ads to grow your local business in 2026.", images: ["https://images.pexels.com/photos/13689045/pexels-photo-13689045.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-katra-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

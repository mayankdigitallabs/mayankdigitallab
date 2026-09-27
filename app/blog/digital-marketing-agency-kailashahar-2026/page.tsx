import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Kailashahar 2026",
  description: "Digital marketing for Kailashahar homestays near Unakoti rock carvings, traders, retailers and hospitals. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Kailashahar", "Kailashahar SEO agency", "Unakoti tourism marketing", "Tripura heritage marketing", "Google Ads Kailashahar"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kailashahar-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Kailashahar 2026",
    description: "Digital marketing for Kailashahar homestays near Unakoti rock carvings, traders, retailers and hospitals. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kailashahar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/9285624/pexels-photo-9285624.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Kailashahar Tripura for Unakoti tourism trade and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Kailashahar 2026", description: "Digital marketing for Kailashahar homestays near Unakoti rock carvings, traders, retailers and hospitals. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/9285624/pexels-photo-9285624.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-kailashahar-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

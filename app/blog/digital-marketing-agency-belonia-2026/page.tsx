import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Belonia 2026",
  description: "Digital marketing for Belonia rubber growers, border traders, retailers and hospitals in southern Tripura. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Belonia", "Belonia SEO agency", "Tripura rubber trade marketing", "south Tripura digital marketing", "Google Ads Belonia"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-belonia-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Belonia 2026",
    description: "Digital marketing for Belonia rubber growers, border traders, retailers and hospitals in southern Tripura. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-belonia-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/9285625/pexels-photo-9285625.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Belonia Tripura for rubber trade border commerce and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Belonia 2026", description: "Digital marketing for Belonia rubber growers, border traders, retailers and hospitals in southern Tripura. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/9285625/pexels-photo-9285625.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-belonia-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Padum 2026",
  description: "Digital marketing for Padum homestays, Chadar trek and Zanskar trekking operators, retailers and hospitals. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Padum", "Padum SEO agency", "Chadar trek marketing", "Zanskar trekking marketing", "Google Ads Padum"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-padum-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Padum 2026",
    description: "Digital marketing for Padum homestays, Chadar trek and Zanskar trekking operators, retailers and hospitals. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-padum-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/14790157/pexels-photo-14790157.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Padum Ladakh for Zanskar trekking and Chadar frozen river tourism businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Padum 2026", description: "Digital marketing for Padum homestays, Chadar trek and Zanskar trekking operators, retailers and hospitals. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/14790157/pexels-photo-14790157.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-padum-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

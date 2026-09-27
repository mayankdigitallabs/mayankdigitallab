import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Tura 2026",
  description: "Digital marketing for Tura traders, retailers, hospitals and tourism operators serving Garo Hills and Nokrek National Park. SEO and Google Ads for 2026.",
  keywords: ["digital marketing agency Tura", "Tura SEO agency", "Garo Hills digital marketing", "Nokrek tourism marketing", "Google Ads Tura"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tura-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Tura 2026: Garo Hills Trade SEO",
    description: "Digital marketing for Tura traders, retailers, hospitals and tourism operators serving Garo Hills and Nokrek National Park. SEO and Google Ads for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tura-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2440022/pexels-photo-2440022.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Tura Meghalaya for Garo Hills trade retail and Nokrek tourism businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Tura 2026", description: "Digital marketing for Tura traders, retailers, hospitals and tourism operators serving Garo Hills and Nokrek National Park. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/2440022/pexels-photo-2440022.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-tura-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

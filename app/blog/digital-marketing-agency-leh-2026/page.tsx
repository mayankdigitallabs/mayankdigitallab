import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Leh 2026",
  description: "Digital marketing for Leh hotels, Pangong and Nubra tour operators, retailers and hospitals. SEO and Google Ads to grow your local business through 2026.",
  keywords: ["digital marketing agency Leh", "Leh SEO agency", "Ladakh digital marketing", "Leh tourism marketing", "Google Ads Leh"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-leh-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Leh 2026",
    description: "Digital marketing for Leh hotels, Pangong and Nubra tour operators, retailers and hospitals. SEO and Google Ads to grow your local business through 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-leh-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/14790154/pexels-photo-14790154.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Leh Ladakh for high altitude tourism hospitality and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Leh 2026", description: "Digital marketing for Leh hotels, Pangong and Nubra tour operators, retailers and hospitals. SEO and Google Ads to grow your local business through 2026.", images: ["https://images.pexels.com/photos/14790154/pexels-photo-14790154.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-leh-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Mandi 2026",
  description: "Digital marketing for Mandi IIT-linked businesses, Shivratri Mela commerce, regional traders and SMBs. SEO and Google Ads to grow your Mandi business in 2026.",
  keywords: ["digital marketing agency Mandi", "IIT Mandi area marketing", "Mandi Shivratri Mela SEO", "Mandi hill trade", "SEO Himachal"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mandi-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Mandi 2026: IIT Mandi and Fair SEO",
    description: "Digital marketing for Mandi IIT-linked businesses, Shivratri Mela commerce, regional traders and SMBs. SEO and Google Ads to grow your Mandi business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mandi-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3184472/pexels-photo-3184472.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Mandi Himachal Pradesh" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Mandi 2026", description: "Digital marketing for Mandi IIT area, Shivratri Mela trade and hill businesses. SEO for 2026.", images: ["https://images.pexels.com/photos/3184472/pexels-photo-3184472.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-mandi-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

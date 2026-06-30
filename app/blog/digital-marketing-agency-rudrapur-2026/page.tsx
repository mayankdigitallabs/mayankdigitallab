import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Rudrapur 2026",
  description: "Digital marketing for Rudrapur SIDCUL industrial vendors, automotive ancillary suppliers, pharma and SMBs. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Rudrapur", "SIDCUL vendor marketing", "Pantnagar auto ancillary SEO", "Rudrapur pharma B2B", "SEO Uttarakhand industrial"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-rudrapur-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Rudrapur 2026: SIDCUL Industrial and Auto Vendors",
    description: "Digital marketing for Rudrapur SIDCUL industrial vendors, automotive ancillary suppliers, pharma and SMBs. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-rudrapur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3184467/pexels-photo-3184467.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Rudrapur Uttarakhand" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Rudrapur 2026", description: "Digital marketing for Rudrapur SIDCUL Pantnagar industrial vendors, auto ancillary and pharma. SEO for 2026.", images: ["https://images.pexels.com/photos/3184467/pexels-photo-3184467.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-rudrapur-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

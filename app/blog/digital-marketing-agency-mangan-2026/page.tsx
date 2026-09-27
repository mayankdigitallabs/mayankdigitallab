import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Mangan 2026",
  description: "Digital marketing for Mangan homestays near Yumthang Valley, cardamom growers, retailers and hospitals. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Mangan", "Mangan SEO agency", "Yumthang Valley tourism marketing", "Sikkim cardamom marketing", "Google Ads Mangan"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mangan-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Mangan 2026",
    description: "Digital marketing for Mangan homestays near Yumthang Valley, cardamom growers, retailers and hospitals. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mangan-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/11467845/pexels-photo-11467845.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Mangan Sikkim for Yumthang Valley tourism cardamom trade and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Mangan 2026", description: "Digital marketing for Mangan homestays near Yumthang Valley, cardamom growers, retailers and hospitals. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/11467845/pexels-photo-11467845.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-mangan-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

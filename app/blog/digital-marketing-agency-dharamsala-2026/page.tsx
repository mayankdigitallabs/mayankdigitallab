import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Dharamsala 2026",
  description: "Digital marketing for Dharamsala McLeodganj hotels, Tibetan crafts, yoga retreats, IPL cricket-week businesses and SMBs. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Dharamsala", "McLeodganj hotel SEO", "Tibetan tourism Dharamsala", "Dharamsala IPL cricket marketing", "SEO Himachal Pradesh"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dharamsala-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Dharamsala 2026: McLeodganj and Tibetan Tourism SEO",
    description: "Digital marketing for Dharamsala McLeodganj hotels, Tibetan crafts, yoga retreats, IPL cricket-week businesses and SMBs. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dharamsala-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/37248324/pexels-photo-37248324.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Scenic view of snow-capped Himalayan mountains in Dharamshala, Himachal Pradesh" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Dharamsala 2026", description: "Digital marketing for Dharamsala McLeodganj hotels, Tibetan tourism and yoga retreats. SEO for 2026.", images: ["https://images.pexels.com/photos/37248324/pexels-photo-37248324.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-dharamsala-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Williamnagar 2026",
  description: "Digital marketing for Williamnagar limestone and coal-adjacent traders, retailers and hospitals in East Garo Hills. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Williamnagar", "Williamnagar SEO agency", "East Garo Hills digital marketing", "Williamnagar trade marketing", "Google Ads Williamnagar"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-williamnagar-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Williamnagar 2026",
    description: "Digital marketing for Williamnagar limestone and coal-adjacent traders, retailers and hospitals in East Garo Hills. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-williamnagar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2440025/pexels-photo-2440025.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Williamnagar Meghalaya for East Garo Hills trade retail and healthcare businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Williamnagar 2026", description: "Digital marketing for Williamnagar limestone and coal-adjacent traders, retailers and hospitals in East Garo Hills. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/2440025/pexels-photo-2440025.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-williamnagar-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

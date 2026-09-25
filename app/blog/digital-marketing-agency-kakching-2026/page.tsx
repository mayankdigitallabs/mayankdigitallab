import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Kakching 2026",
  description: "Digital marketing for Kakching rice and vegetable traders, retailers, hospitals and coaching institutes. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Kakching", "Kakching SEO agency", "Manipur market town marketing", "Kakching agriculture marketing", "Google Ads Kakching"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kakching-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Kakching 2026",
    description: "Digital marketing for Kakching rice and vegetable traders, retailers, hospitals and coaching institutes. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kakching-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4993098/pexels-photo-4993098.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Kakching Manipur for agricultural trade and market town retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Kakching 2026", description: "Digital marketing for Kakching rice and vegetable traders, retailers, hospitals and coaching institutes. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/4993098/pexels-photo-4993098.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-kakching-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

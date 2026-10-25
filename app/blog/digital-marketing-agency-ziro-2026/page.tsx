import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Ziro 2026",
  description: "Digital marketing for Ziro homestays near the Apatani valley, music festival vendors, retailers and hospitals. SEO and Google Ads for 2026 business growth.",
  keywords: ["digital marketing agency Ziro", "Ziro SEO agency", "Ziro Music Festival marketing", "Apatani valley tourism marketing", "Google Ads Ziro"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ziro-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Ziro 2026",
    description: "Digital marketing for Ziro homestays near the Apatani valley, music festival vendors, retailers and hospitals. SEO and Google Ads for 2026 business growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ziro-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/6352575/pexels-photo-6352575.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Ziro Arunachal Pradesh for Apatani valley tourism music festival and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Ziro 2026", description: "Digital marketing for Ziro homestays near the Apatani valley, music festival vendors, retailers and hospitals. SEO and Google Ads for 2026 business growth.", images: ["https://images.pexels.com/photos/6352575/pexels-photo-6352575.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-ziro-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

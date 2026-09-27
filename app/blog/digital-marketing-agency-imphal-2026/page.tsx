import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Imphal 2026",
  description: "Digital marketing for Imphal handloom sellers, retailers, hospitals and coaching institutes. SEO and Google Ads to grow your Manipur business in 2026.",
  keywords: ["digital marketing agency Imphal", "Imphal SEO agency", "Manipur digital marketing", "Imphal handloom marketing", "Google Ads Imphal"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-imphal-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Imphal 2026",
    description: "Digital marketing for Imphal handloom sellers, retailers, hospitals and coaching institutes. SEO and Google Ads to grow your Manipur business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-imphal-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4993095/pexels-photo-4993095.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Imphal Manipur for handloom retail and healthcare businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Imphal 2026", description: "Digital marketing for Imphal handloom sellers, retailers, hospitals and coaching institutes. SEO and Google Ads to grow your Manipur business in 2026.", images: ["https://images.pexels.com/photos/4993095/pexels-photo-4993095.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-imphal-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

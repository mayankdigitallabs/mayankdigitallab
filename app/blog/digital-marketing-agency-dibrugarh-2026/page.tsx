import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Dibrugarh 2026",
  description: "Digital marketing for Dibrugarh tea gardens, oil sector vendors, hospitals and retailers across Upper Assam. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Dibrugarh", "Dibrugarh SEO agency", "Dibrugarh tea garden marketing", "Upper Assam digital marketing", "Google Ads Dibrugarh"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dibrugarh-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Dibrugarh 2026",
    description: "Digital marketing for Dibrugarh tea gardens, oil sector vendors, hospitals and retailers across Upper Assam. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dibrugarh-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4919440/pexels-photo-4919440.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Dibrugarh Assam for tea garden oil sector and Upper Assam retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Dibrugarh 2026", description: "Digital marketing for Dibrugarh tea gardens, oil sector vendors, hospitals and retailers across Upper Assam. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/4919440/pexels-photo-4919440.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-dibrugarh-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

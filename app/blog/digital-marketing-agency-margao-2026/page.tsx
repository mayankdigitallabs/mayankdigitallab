import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Margao 2026",
  description: "Digital marketing for Margao retailers, traders, hospitals and coaching institutes serving South Goa. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Margao", "Margao SEO agency", "South Goa digital marketing", "Madgaon trade marketing", "Google Ads Margao"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-margao-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Margao 2026",
    description: "Digital marketing for Margao retailers, traders, hospitals and coaching institutes serving South Goa. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-margao-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/12578933/pexels-photo-12578933.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Margao Goa for retail trade and healthcare businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Margao 2026", description: "Digital marketing for Margao retailers, traders, hospitals and coaching institutes serving South Goa. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/12578933/pexels-photo-12578933.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-margao-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Aizawl 2026",
  description: "Digital marketing for Aizawl retailers, bamboo craft sellers, hospitals and coaching institutes. SEO and Google Ads to grow your Mizoram business in 2026.",
  keywords: ["digital marketing agency Aizawl", "Aizawl SEO agency", "Mizoram digital marketing", "Aizawl bamboo craft marketing", "Google Ads Aizawl"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-aizawl-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Aizawl 2026",
    description: "Digital marketing for Aizawl retailers, bamboo craft sellers, hospitals and coaching institutes. SEO and Google Ads to grow your Mizoram business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-aizawl-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/6045296/pexels-photo-6045296.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Aizawl Mizoram for retail bamboo craft and startup businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Aizawl 2026", description: "Digital marketing for Aizawl retailers, bamboo craft sellers, hospitals and coaching institutes. SEO and Google Ads to grow your Mizoram business in 2026.", images: ["https://images.pexels.com/photos/6045296/pexels-photo-6045296.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-aizawl-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Champhai 2026",
  description: "Digital marketing for Champhai fruit growers, border traders, retailers and hospitals near the Myanmar trade point. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Champhai", "Champhai SEO agency", "Champhai horticulture marketing", "Zokhawthar border trade marketing", "Google Ads Champhai"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-champhai-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Champhai 2026",
    description: "Digital marketing for Champhai fruit growers, border traders, retailers and hospitals near the Myanmar trade point. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-champhai-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/6045298/pexels-photo-6045298.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Champhai Mizoram for horticulture border trade and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Champhai 2026", description: "Digital marketing for Champhai fruit growers, border traders, retailers and hospitals near the Myanmar trade point. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/6045298/pexels-photo-6045298.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-champhai-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

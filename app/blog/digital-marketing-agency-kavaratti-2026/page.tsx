import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Kavaratti",
  description: "Digital marketing for Kavaratti lagoon resorts, diving and water sports operators, and permit travel agencies. SEO and Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Kavaratti", "Kavaratti SEO agency", "Lakshadweep tourism marketing", "Lakshadweep permit travel marketing", "Google Ads Kavaratti"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kavaratti-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Kavaratti 2026",
    description: "Digital marketing for Kavaratti lagoon resorts, diving and water sports operators, and permit travel agencies. SEO and Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kavaratti-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/21617942/pexels-photo-21617942.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Kavaratti Lakshadweep for lagoon resort diving and permit travel businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Kavaratti", description: "Digital marketing for Kavaratti lagoon resorts, diving and water sports operators, and permit travel agencies. SEO and Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/21617942/pexels-photo-21617942.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-kavaratti-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

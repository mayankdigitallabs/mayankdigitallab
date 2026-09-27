import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Puducherry",
  description: "Digital marketing for Puducherry hotels near the French Quarter, retailers, restaurants and hospitals. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Puducherry", "Puducherry SEO agency", "French Quarter tourism marketing", "Auroville marketing", "Google Ads Puducherry"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-puducherry-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Puducherry 2026",
    description: "Digital marketing for Puducherry hotels near the French Quarter, retailers, restaurants and hospitals. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-puducherry-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/15801269/pexels-photo-15801269.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Puducherry for French Quarter tourism retail and hospitality businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Puducherry", description: "Digital marketing for Puducherry hotels near the French Quarter, retailers, restaurants and hospitals. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/15801269/pexels-photo-15801269.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-puducherry-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

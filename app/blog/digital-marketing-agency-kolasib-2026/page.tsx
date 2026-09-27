import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Kolasib 2026",
  description: "Digital marketing for Kolasib traders, retailers, hospitals and transport businesses on the Assam-Mizoram gateway route. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Kolasib", "Kolasib SEO agency", "Mizoram gateway digital marketing", "Kolasib trade marketing", "Google Ads Kolasib"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kolasib-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Kolasib 2026",
    description: "Digital marketing for Kolasib traders, retailers, hospitals and transport businesses on the Assam-Mizoram gateway route. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kolasib-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/6045299/pexels-photo-6045299.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Kolasib Mizoram for gateway trade retail and transport businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Kolasib 2026", description: "Digital marketing for Kolasib traders, retailers, hospitals and transport businesses on the Assam-Mizoram gateway route. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/6045299/pexels-photo-6045299.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-kolasib-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

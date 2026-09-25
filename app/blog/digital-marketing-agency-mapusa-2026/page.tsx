import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Mapusa 2026",
  description: "Digital marketing for Mapusa retailers, spice and produce traders, hospitals and homestays near North Goa's beaches. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Mapusa", "Mapusa SEO agency", "North Goa digital marketing", "Mapusa Friday market marketing", "Google Ads Mapusa"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mapusa-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Mapusa 2026",
    description: "Digital marketing for Mapusa retailers, spice and produce traders, hospitals and homestays near North Goa's beaches. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mapusa-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/12578934/pexels-photo-12578934.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Mapusa Goa for market trade retail and beach gateway hospitality businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Mapusa 2026", description: "Digital marketing for Mapusa retailers, spice and produce traders, hospitals and homestays near North Goa's beaches. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/12578934/pexels-photo-12578934.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-mapusa-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

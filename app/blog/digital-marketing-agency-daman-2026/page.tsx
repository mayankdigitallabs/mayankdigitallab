import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Daman",
  description: "Digital marketing for Daman beach resorts, retailers, industrial vendors and hospitals near Gujarat's coast. SEO and Google Ads for 2026 growth plans.",
  keywords: ["digital marketing agency Daman", "Daman SEO agency", "Daman tourism marketing", "Daman Diu digital marketing", "Google Ads Daman"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-daman-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Daman 2026",
    description: "Digital marketing for Daman beach resorts, retailers, industrial vendors and hospitals near Gujarat's coast. SEO and Google Ads for 2026 growth plans.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-daman-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/17023492/pexels-photo-17023492.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Daman for coastal tourism retail and industrial businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Daman", description: "Digital marketing for Daman beach resorts, retailers, industrial vendors and hospitals near Gujarat's coast. SEO and Google Ads for 2026 growth plans.", images: ["https://images.pexels.com/photos/17023492/pexels-photo-17023492.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-daman-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

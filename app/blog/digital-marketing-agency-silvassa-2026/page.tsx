import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Silvassa",
  description: "Digital marketing for Silvassa manufacturers, retailers, hospitals and coaching institutes near Gujarat and Maharashtra. SEO and Ads to grow in 2026 too.",
  keywords: ["digital marketing agency Silvassa", "Silvassa SEO agency", "Silvassa industrial marketing", "Dadra Nagar Haveli digital marketing", "Google Ads Silvassa"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-silvassa-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Silvassa 2026",
    description: "Digital marketing for Silvassa manufacturers, retailers, hospitals and coaching institutes near Gujarat and Maharashtra. SEO and Ads to grow in 2026 too.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-silvassa-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/31212954/pexels-photo-31212954.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Silvassa for industrial manufacturing retail and healthcare businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Silvassa", description: "Digital marketing for Silvassa manufacturers, retailers, hospitals and coaching institutes near Gujarat and Maharashtra. SEO and Ads to grow in 2026 too.", images: ["https://images.pexels.com/photos/31212954/pexels-photo-31212954.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-silvassa-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

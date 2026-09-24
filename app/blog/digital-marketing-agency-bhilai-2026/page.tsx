import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Bhilai 2026",
  description: "Digital marketing for Bhilai steel ancillary units, retailers, hospitals and coaching centres near Bhilai Steel Plant. SEO and Google Ads for 2026 growth.",
  keywords: ["digital marketing agency Bhilai", "Bhilai SEO agency", "Bhilai Steel Plant vendor marketing", "Bhilai Durg digital marketing", "Google Ads Bhilai"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bhilai-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Bhilai 2026",
    description: "Digital marketing for Bhilai steel ancillary units, retailers, hospitals and coaching centres near Bhilai Steel Plant. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bhilai-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Bhilai Chhattisgarh for steel plant ancillary units and Bhilai-Durg retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Bhilai 2026", description: "Digital marketing for Bhilai steel ancillary units, retailers, hospitals and coaching centres near Bhilai Steel Plant. SEO and Google Ads for 2026 growth.", images: ["https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-bhilai-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

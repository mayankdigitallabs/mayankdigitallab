import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Durg 2026",
  description: "Digital marketing for Durg agri-traders, retailers, hospitals and coaching institutes in the Bhilai-Durg twin-city market. SEO and Google Ads for 2026.",
  keywords: ["digital marketing agency Durg", "Durg SEO agency", "Durg Bhilai digital marketing", "Durg agri trade marketing", "Google Ads Durg"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-durg-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Durg 2026",
    description: "Digital marketing for Durg agri-traders, retailers, hospitals and coaching institutes in the Bhilai-Durg twin-city market. SEO and Google Ads for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-durg-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Durg Chhattisgarh for agricultural trade retail and education businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Durg 2026", description: "Digital marketing for Durg agri-traders, retailers, hospitals and coaching institutes in the Bhilai-Durg twin-city market. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-durg-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

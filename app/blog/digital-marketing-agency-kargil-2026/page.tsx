import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Kargil 2026",
  description: "Digital marketing for Kargil apricot traders, retailers, hospitals and homestays on the Zanskar route. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Kargil", "Kargil SEO agency", "Kargil apricot marketing", "Zanskar gateway marketing", "Google Ads Kargil"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kargil-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Kargil 2026",
    description: "Digital marketing for Kargil apricot traders, retailers, hospitals and homestays on the Zanskar route. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kargil-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/14790155/pexels-photo-14790155.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Kargil Ladakh for apricot trade retail and Zanskar gateway hospitality businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Kargil 2026", description: "Digital marketing for Kargil apricot traders, retailers, hospitals and homestays on the Zanskar route. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/14790155/pexels-photo-14790155.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-kargil-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

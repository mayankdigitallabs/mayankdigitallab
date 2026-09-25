import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Bishnupur 2026",
  description: "Digital marketing for Bishnupur homestays near Loktak Lake, handloom weavers, retailers and hospitals. SEO and Google Ads to grow your business in 2026.",
  keywords: ["digital marketing agency Bishnupur", "Bishnupur SEO agency", "Loktak Lake tourism marketing", "Moirang handloom marketing", "Google Ads Bishnupur"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bishnupur-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Bishnupur 2026",
    description: "Digital marketing for Bishnupur homestays near Loktak Lake, handloom weavers, retailers and hospitals. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bishnupur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4993097/pexels-photo-4993097.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Bishnupur Manipur for Loktak Lake tourism and handloom weaving businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Bishnupur 2026", description: "Digital marketing for Bishnupur homestays near Loktak Lake, handloom weavers, retailers and hospitals. SEO and Google Ads to grow your business in 2026.", images: ["https://images.pexels.com/photos/4993097/pexels-photo-4993097.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-bishnupur-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

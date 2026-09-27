import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Jorhat 2026",
  description: "Digital marketing for Jorhat tea industry offices, agri-businesses, hospitals and retailers near Majuli and Assam Agricultural University. SEO for 2026.",
  keywords: ["digital marketing agency Jorhat", "Jorhat SEO agency", "Jorhat tea industry marketing", "Majuli tourism marketing", "Google Ads Jorhat"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jorhat-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Jorhat 2026: Tea Industry HQ SEO",
    description: "Digital marketing for Jorhat tea industry offices, agri-businesses, hospitals and retailers near Majuli and Assam Agricultural University. SEO for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jorhat-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4919441/pexels-photo-4919441.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Jorhat Assam for tea industry offices agricultural businesses and education institutes" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Jorhat 2026", description: "Digital marketing for Jorhat tea industry offices, agri-businesses, hospitals and retailers near Majuli and Assam Agricultural University. SEO for 2026.", images: ["https://images.pexels.com/photos/4919441/pexels-photo-4919441.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-jorhat-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Gangtok 2026",
  description: "Digital marketing for Gangtok hotels, MG Road retailers, organic produce sellers and hospitals. SEO and Google Ads to grow your local business in 2026.",
  keywords: ["digital marketing agency Gangtok", "Gangtok SEO agency", "Sikkim digital marketing", "Gangtok tourism marketing", "Google Ads Gangtok"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gangtok-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Gangtok 2026",
    description: "Digital marketing for Gangtok hotels, MG Road retailers, organic produce sellers and hospitals. SEO and Google Ads to grow your local business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gangtok-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/11467841/pexels-photo-11467841.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Gangtok Sikkim for tourism retail and organic produce businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Gangtok 2026", description: "Digital marketing for Gangtok hotels, MG Road retailers, organic produce sellers and hospitals. SEO and Google Ads to grow your local business in 2026.", images: ["https://images.pexels.com/photos/11467841/pexels-photo-11467841.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-gangtok-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Gulmarg 2026",
  description: "Digital marketing for Gulmarg hotels, ski schools, gondola-adjacent operators and retailers. SEO and Google Ads to grow your local business through 2026.",
  keywords: ["digital marketing agency Gulmarg", "Gulmarg SEO agency", "Gulmarg ski tourism marketing", "Gulmarg Gondola marketing", "Google Ads Gulmarg"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gulmarg-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Gulmarg 2026",
    description: "Digital marketing for Gulmarg hotels, ski schools, gondola-adjacent operators and retailers. SEO and Google Ads to grow your local business through 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gulmarg-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/13689046/pexels-photo-13689046.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Gulmarg Kashmir for ski tourism gondola and adventure hospitality businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Gulmarg 2026", description: "Digital marketing for Gulmarg hotels, ski schools, gondola-adjacent operators and retailers. SEO and Google Ads to grow your local business through 2026.", images: ["https://images.pexels.com/photos/13689046/pexels-photo-13689046.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-gulmarg-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

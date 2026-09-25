import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Namchi 2026",
  description: "Digital marketing for Namchi hotels near Char Dham and Samdruptse, tea garden operators, retailers and hospitals. SEO and Google Ads for 2026 growth plan.",
  keywords: ["digital marketing agency Namchi", "Namchi SEO agency", "Char Dham Sikkim marketing", "Samdruptse tourism marketing", "Google Ads Namchi"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-namchi-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Namchi 2026",
    description: "Digital marketing for Namchi hotels near Char Dham and Samdruptse, tea garden operators, retailers and hospitals. SEO and Google Ads for 2026 growth plan.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-namchi-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/11467842/pexels-photo-11467842.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Namchi Sikkim for pilgrimage tourism tea garden and retail businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Namchi 2026", description: "Digital marketing for Namchi hotels near Char Dham and Samdruptse, tea garden operators, retailers and hospitals. SEO and Google Ads for 2026 growth plan.", images: ["https://images.pexels.com/photos/11467842/pexels-photo-11467842.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-namchi-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

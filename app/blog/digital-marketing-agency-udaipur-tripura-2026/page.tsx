import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Udaipur Tripura",
  description: "Digital marketing for Udaipur Tripura hotels near Tripura Sundari Temple, retailers and hospitals. SEO and Google Ads to grow your local business in 2026.",
  keywords: ["digital marketing agency Udaipur Tripura", "Udaipur Tripura SEO agency", "Tripura Sundari Temple marketing", "Neermahal tourism marketing", "Google Ads Udaipur Tripura"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-udaipur-tripura-2026" },
  openGraph: {
    title: "Digital Marketing in Udaipur Tripura",
    description: "Digital marketing for Udaipur Tripura hotels near Tripura Sundari Temple, retailers and hospitals. SEO and Google Ads to grow your local business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-udaipur-tripura-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/9285622/pexels-photo-9285622.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Udaipur Tripura for temple tourism retail and healthcare businesses" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Udaipur Tripura", description: "Digital marketing for Udaipur Tripura hotels near Tripura Sundari Temple, retailers and hospitals. SEO and Google Ads to grow your local business in 2026.", images: ["https://images.pexels.com/photos/9285622/pexels-photo-9285622.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-udaipur-tripura-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

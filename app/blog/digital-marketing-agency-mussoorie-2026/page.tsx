import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Mussoorie 2026",
  description: "Digital marketing for Mussoorie hotels, hill tourism operators, boarding schools and SMBs. SEO and Google Ads to grow your Mussoorie business in 2026.",
  keywords: ["digital marketing agency Mussoorie", "Mussoorie hotel SEO", "Queen of Hills tourism marketing", "boarding school SEO Mussoorie", "Google Ads Mussoorie"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mussoorie-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Mussoorie 2026: Queen of Hills Hotels and Schools SEO",
    description: "Digital marketing for Mussoorie hotels, hill tourism operators, boarding schools and SMBs. SEO and Google Ads to grow your Mussoorie business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mussoorie-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3184468/pexels-photo-3184468.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Mussoorie Uttarakhand" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Mussoorie 2026", description: "Digital marketing for Mussoorie hotels, tourism, boarding schools and honeymoon properties. SEO for 2026.", images: ["https://images.pexels.com/photos/3184468/pexels-photo-3184468.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-mussoorie-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

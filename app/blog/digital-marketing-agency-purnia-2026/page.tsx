import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Purnia 2026",
  description: "Digital marketing for Purnia jute mills, agricultural traders, banana exporters and SMB brands. SEO and Google Ads to grow your Purnia business in 2026.",
  keywords: ["digital marketing agency Purnia", "SEO Purnia", "jute mill marketing", "Purnia banana export", "Google Ads Purnia"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-purnia-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Purnia 2026: Jute, Agri Trade and SMB SEO",
    description: "Digital marketing for Purnia jute mills, agricultural traders, banana exporters and SMB brands. SEO and Google Ads to grow your Purnia business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-purnia-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3184457/pexels-photo-3184457.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Digital marketing agency in Purnia Bihar" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Agency Purnia 2026", description: "Digital marketing for Purnia jute, banana exporters and agri-traders. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/3184457/pexels-photo-3184457.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-purnia-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

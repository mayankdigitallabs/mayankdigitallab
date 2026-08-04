import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Begusarai 2026",
  description: "Digital marketing for Begusarai refinery vendors, fertilizer suppliers, traders and SMB brands. SEO and Google Ads to grow your Begusarai business in 2026.",
  keywords: ["digital marketing agency Begusarai", "Barauni refinery vendor marketing", "SEO Begusarai", "IOC vendor B2B", "Google Ads Begusarai"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-begusarai-2026" },
  openGraph: {
    title: "Digital Marketing Agency in Begusarai 2026: Refinery Town and Industrial SEO",
    description: "Digital marketing for Begusarai refinery vendors, fertilizer suppliers, traders and SMB brands. SEO and Google Ads to grow your Begusarai business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-begusarai-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4883682/pexels-photo-4883682.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Industrial refinery with pipes and towers, representing Begusarai's Barauni Refinery economy" }],
  },
  twitter: { card: "summary_large_image", title: "Digital Marketing Begusarai 2026", description: "Digital marketing for Begusarai refinery vendors, fertilizer suppliers and traders. SEO and Google Ads for 2026.", images: ["https://images.pexels.com/photos/4883682/pexels-photo-4883682.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "digital-marketing-agency-begusarai-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

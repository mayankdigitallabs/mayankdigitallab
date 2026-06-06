import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Nizamabad 2026",
  description: "Digital marketing for Nizamabad turmeric traders, sugar mills, and agri businesses. SEO and Google Ads to grow your Nizamabad business in Telangana in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-nizamabad-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Nizamabad 2026",
    description: "Digital marketing for Nizamabad turmeric traders, sugar mills, and agri businesses. SEO and Google Ads to grow your Nizamabad business in Telangana in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-nizamabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Nizamabad turmeric trade sugar mills agri businesses Telangana",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Nizamabad 2026",
    description: "Digital marketing for Nizamabad turmeric traders, sugar mills, and agri businesses. SEO and Google Ads to grow your Nizamabad business in Telangana in 2026.",
    images: ["https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function NizamabadPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-nizamabad-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

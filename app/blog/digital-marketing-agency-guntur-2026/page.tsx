import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Guntur 2026",
  description: "Digital marketing for Guntur tobacco traders, chilli exporters, and cotton businesses. SEO and Google Ads to grow your Guntur business in Andhra Pradesh 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-guntur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Guntur 2026",
    description: "Digital marketing for Guntur tobacco traders, chilli exporters, and cotton businesses. SEO and Google Ads to grow your Guntur business in Andhra Pradesh 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-guntur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/112780/pexels-photo-112780.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Dried red chilli peppers, representing Guntur's Mirchi Yard, the world's largest chilli trading market",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Guntur 2026",
    description: "Digital marketing for Guntur tobacco traders, chilli exporters, and cotton businesses. SEO and Google Ads to grow your Guntur business in Andhra Pradesh 2026.",
    images: ["https://images.pexels.com/photos/112780/pexels-photo-112780.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function GunturPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-guntur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

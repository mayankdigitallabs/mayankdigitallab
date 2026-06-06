import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Tirupati 2026",
  description: "Digital marketing for Tirupati temple tourism businesses, pilgrim hotels, and education brands. SEO and Google Ads to grow your Tirupati business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tirupati-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Tirupati 2026",
    description: "Digital marketing for Tirupati temple tourism businesses, pilgrim hotels, and education brands. SEO and Google Ads to grow your Tirupati business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tirupati-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Tirupati temple tourism pilgrim hotels education Andhra Pradesh",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Tirupati 2026",
    description: "Digital marketing for Tirupati temple tourism businesses, pilgrim hotels, and education brands. SEO and Google Ads to grow your Tirupati business in 2026.",
    images: ["https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function TirupatiPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-tirupati-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

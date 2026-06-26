import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Alappuzha 2026",
  description: "Digital marketing for Alappuzha houseboat operators, beach hotels and coir exporters. SEO and Google Ads to grow your Alappuzha business fast in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-alappuzha-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Alappuzha 2026",
    description: "Digital marketing for Alappuzha houseboat operators, beach hotels and coir exporters. SEO and Google Ads to grow your Alappuzha business fast in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-alappuzha-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184439/pexels-photo-3184439.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Alappuzha houseboat operators Vembanad backwaters Kerala",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Alappuzha 2026",
    description: "Digital marketing for Alappuzha houseboat operators, beach hotels and coir exporters. SEO and Google Ads to grow your Alappuzha business fast in 2026.",
    images: ["https://images.pexels.com/photos/3184439/pexels-photo-3184439.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function AlappuzhaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-alappuzha-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

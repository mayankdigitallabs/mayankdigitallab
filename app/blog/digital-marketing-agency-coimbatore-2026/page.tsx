import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Coimbatore 2026",
  description: "Digital marketing agency in Coimbatore for textile exporters, pump manufacturers, and IT companies. SEO, Google Ads, and lead generation in Tamil Nadu 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-coimbatore-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Coimbatore 2026",
    description: "Digital marketing agency in Coimbatore for textile exporters, pump manufacturers, and IT companies. SEO, Google Ads, and lead generation in Tamil Nadu 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-coimbatore-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184414/pexels-photo-3184414.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Coimbatore digital marketing agency Tamil Nadu",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Coimbatore 2026",
    description: "Digital marketing agency in Coimbatore for textile exporters, pump manufacturers, and IT companies. SEO, Google Ads, and lead generation in Tamil Nadu 2026.",
    images: ["https://images.pexels.com/photos/3184414/pexels-photo-3184414.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function CoimbatorePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-coimbatore-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

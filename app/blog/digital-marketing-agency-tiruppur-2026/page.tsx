import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Tiruppur 2026",
  description: "Digital marketing agency in Tiruppur for knitwear exporters and garment brands. SEO and Google Ads to grow your Tiruppur business in Tamil Nadu in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tiruppur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Tiruppur 2026",
    description: "Digital marketing agency in Tiruppur for knitwear exporters and garment brands. SEO and Google Ads to grow your Tiruppur business in Tamil Nadu in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tiruppur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184419/pexels-photo-3184419.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Tiruppur digital marketing agency knitwear exporter Tamil Nadu",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Tiruppur 2026",
    description: "Digital marketing agency in Tiruppur for knitwear exporters and garment brands. SEO and Google Ads to grow your Tiruppur business in Tamil Nadu in 2026.",
    images: ["https://images.pexels.com/photos/3184419/pexels-photo-3184419.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function TiruppurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-tiruppur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

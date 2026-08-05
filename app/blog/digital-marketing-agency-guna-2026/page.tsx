import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Guna 2026",
  description: "Digital marketing agency in Guna MP for agricultural traders, pharma firms, and local businesses. SEO and Google Ads to grow your Guna business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-guna-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Guna MP 2026",
    description: "Digital marketing agency in Guna MP for agricultural traders, pharma firms, and local businesses. SEO and Google Ads to grow your Guna business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-guna-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/38740387/pexels-photo-38740387.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Vast green soybean field under a cloudy sky, representing Guna's soybean and wheat trading economy",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Guna MP 2026",
    description: "Digital marketing agency in Guna MP for agricultural traders, pharma firms, and local businesses. SEO and Google Ads to grow your Guna business in 2026.",
    images: ["https://images.pexels.com/photos/38740387/pexels-photo-38740387.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function GunaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-guna-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

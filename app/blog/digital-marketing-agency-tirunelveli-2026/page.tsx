import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Tirunelveli 2026",
  description: "Digital marketing for Tirunelveli halwa brands, banana farmers, and wind energy firms. SEO and Google Ads to grow Tirunelveli businesses in Tamil Nadu 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tirunelveli-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Tirunelveli 2026",
    description: "Digital marketing for Tirunelveli halwa brands, banana farmers, and wind energy firms. SEO and Google Ads to grow Tirunelveli businesses in Tamil Nadu 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-tirunelveli-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/16176576/pexels-photo-16176576.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Tirunelveli digital marketing agency Tamil Nadu",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Tirunelveli 2026",
    description: "Digital marketing for Tirunelveli halwa brands, banana farmers, and wind energy firms. SEO and Google Ads to grow Tirunelveli businesses in Tamil Nadu 2026.",
    images: ["https://images.pexels.com/photos/16176576/pexels-photo-16176576.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function TirunelveliPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-tirunelveli-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Panipat 2026",
  description: "Digital marketing agency in Panipat for textile recycling, handloom exports, and heritage tourism. SEO and Google Ads to grow your Panipat business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-panipat-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Panipat 2026 - Textiles & Heritage",
    description: "Digital marketing agency in Panipat for textile recycling, handloom exports, and heritage tourism. SEO and Google Ads to grow your Panipat business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-panipat-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184352/pexels-photo-3184352.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Panipat textile recycling and heritage tourism Haryana",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Panipat 2026 - Textiles & Heritage",
    description: "Digital marketing agency in Panipat for textile recycling, handloom exports, and heritage tourism. SEO and Google Ads to grow your Panipat business in 2026.",
    images: ["https://images.pexels.com/photos/3184352/pexels-photo-3184352.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function PanipatPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-panipat-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

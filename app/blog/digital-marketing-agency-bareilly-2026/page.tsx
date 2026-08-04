import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Bareilly 2026",
  description: "Digital marketing agency in Bareilly for furniture exports, floriculture, and bamboo products. SEO and Google Ads to grow your Bareilly business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bareilly-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Bareilly 2026 - Furniture City",
    description: "Digital marketing agency in Bareilly for furniture exports, floriculture, and bamboo products. SEO and Google Ads to grow your Bareilly business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bareilly-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/20317202/pexels-photo-20317202.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Farmers harvesting flowers in a rural Indian field, representing Bareilly's floriculture economy",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Bareilly 2026 - Furniture City",
    description: "Digital marketing agency in Bareilly for furniture exports, floriculture, and bamboo products. SEO and Google Ads to grow your Bareilly business in 2026.",
    images: ["https://images.pexels.com/photos/20317202/pexels-photo-20317202.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BareillyPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-bareilly-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

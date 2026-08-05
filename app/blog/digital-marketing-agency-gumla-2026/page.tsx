import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Gumla 2026",
  description: "Digital marketing agency for Gumla businesses. SEO, website design, Google Ads & social media to help small businesses in Gumla, Jharkhand grow online.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gumla-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Gumla 2026",
    description: "Digital marketing agency for Gumla businesses. SEO, website design, Google Ads & social media to help small businesses in Gumla, Jharkhand grow online.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gumla-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/35157026/pexels-photo-35157026.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Tranquil rural Jharkhand landscape with green fields and trees, reflecting Gumla's agricultural district character",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Gumla 2026",
    description: "Digital marketing agency for Gumla businesses. SEO, website design, Google Ads & social media to help small businesses in Gumla, Jharkhand grow online.",
    images: ["https://images.pexels.com/photos/35157026/pexels-photo-35157026.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function DigitalMarketingAgencyGumlaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-gumla-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Google Ads vs Meta Ads India 2026",
  description: "Google Ads vs Meta Ads for Indian businesses 2026: compare CPL, audience quality, ROI and which platform wins for B2B, B2C, local and ecommerce in India.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/google-ads-vs-meta-ads-india-2026",
  },
  openGraph: {
    title: "Google Ads vs Meta Ads for Indian Businesses 2026",
    description: "Google Ads vs Meta Ads for Indian businesses 2026: compare CPL, audience quality, ROI and which platform wins for B2B, B2C, local and ecommerce in India.",
    url: "https://www.mayankdigitallabs.in/blog/google-ads-vs-meta-ads-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Google Ads vs Meta Ads India 2026 - digital advertising dashboard on screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Ads vs Meta Ads for Indian Businesses 2026",
    description: "Google Ads vs Meta Ads for Indian businesses 2026: compare CPL, audience quality, ROI and which platform wins for B2B, B2C, local and ecommerce in India.",
    images: ["https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    creator: "@mayankdigitallabs",
  },
};

export default function GoogleAdsVsMetaAdsPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "google-ads-vs-meta-ads-india-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

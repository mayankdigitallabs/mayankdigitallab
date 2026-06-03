import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "SEO vs Google Ads: Which Is Better?",
  description: "SEO vs Google Ads 2026: compare cost, timeline, ROI and intent. SEO builds compounding traffic free long-term. Google Ads delivers leads in 48 hours. Which wins?",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/seo-vs-google-ads-which-is-better-2026",
  },
  openGraph: {
    title: "SEO vs Google Ads: Which Is Better for Your Business 2026",
    description: "SEO vs Google Ads 2026: compare cost, timeline, ROI and intent. SEO builds compounding traffic free long-term. Google Ads delivers leads in 48 hours. Which wins?",
    url: "https://www.mayankdigitallabs.in/blog/seo-vs-google-ads-which-is-better-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/106344/pexels-photo-106344.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "SEO vs Google Ads comparison for businesses in India 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO vs Google Ads: Which Is Better for Your Business?",
    description: "SEO vs Google Ads 2026: compare cost, timeline, ROI and intent. SEO builds compounding traffic free long-term. Google Ads delivers leads in 48 hours. Which wins?",
    images: [
      "https://images.pexels.com/photos/106344/pexels-photo-106344.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    creator: "@mayankdigitallabs",
  },
};

export default function SeoVsGoogleAdsPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "seo-vs-google-ads-which-is-better-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

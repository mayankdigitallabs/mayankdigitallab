import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Facebook Ads vs Google Ads: Complete Comparison Guide 2026",
  description:
    "Facebook Ads vs Google Ads: which is better for your business in 2026? Complete comparison of costs, targeting, and results to help you choose the right platform.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/facebook-ads-vs-google-ads-comparison-2026",
  },
  openGraph: {
    title: "Facebook Ads vs Google Ads: Complete Comparison Guide 2026",
    description:
      "Facebook Ads vs Google Ads: which is better for your business in 2026? Complete comparison of costs, targeting, and results to help you choose the right platform.",
    url: "https://www.mayankdigitallabs.in/blog/facebook-ads-vs-google-ads-comparison-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Facebook Ads vs Google Ads comparison guide 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Facebook Ads vs Google Ads: Complete Comparison Guide 2026",
    description:
      "Which is better — Facebook Ads or Google Ads? Full comparison guide for businesses in 2026.",
    images: [
      "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function Page() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "facebook-ads-vs-google-ads-comparison-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

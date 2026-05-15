import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Facebook Ads for Local Business 2026: Full Beginner Guide",
  description: "Run Facebook Ads for your local business in 2026. Step-by-step guide to targeting, budgets, and ad types that actually bring real customers — not just likes.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/facebook-ads-local-business-guide-2026",
  },
  openGraph: {
    title: "Facebook Ads for Local Business 2026: Full Guide",
    description: "Run Facebook Ads for your local business in 2026. Step-by-step guide to targeting, budgets, and ad types that actually bring real customers — not just likes.",
    url: "https://www.mayankdigitallabs.in/blog/facebook-ads-local-business-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "facebook ads local business — smartphone showing social media ad for local shop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Facebook Ads for Local Business 2026: Full Guide",
    description: "Run Facebook Ads for your local business in 2026. Step-by-step guide to targeting, budgets, and ad types that actually bring real customers — not just likes.",
    images: ["https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function FacebookAdsLocalBusinessPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "facebook-ads-local-business-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

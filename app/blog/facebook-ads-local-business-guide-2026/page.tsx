import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How to Run Facebook Ads for Local Business 2026: Beginner Guide — Mayank Digital Labs",
  description: "Learn how to run Facebook Ads for your local business in 2026. Step-by-step guide to targeting, budgeting, and creating ads that bring real customers — not just likes.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/facebook-ads-local-business-guide-2026",
  },
  openGraph: {
    title: "How to Run Facebook Ads for Local Business 2026: Step-by-Step Beginner Guide",
    description: "Learn how to run Facebook Ads for your local business in 2026. Step-by-step guide to targeting, budgeting, and creating ads that bring real customers — not just likes.",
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
    title: "How to Run Facebook Ads for Local Business 2026: Step-by-Step Guide",
    description: "Step-by-step guide to Facebook Ads for local business. Targeting, budgets, ad types — all explained for beginners.",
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

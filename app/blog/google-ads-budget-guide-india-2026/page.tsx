import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Google Ads Budget Guide India 2026",
  description:
    "Plan your Google Ads budget for India in 2026. See minimum spends per industry, average CPCs, and a formula to calculate your exact monthly ad budget.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/google-ads-budget-guide-india-2026",
  },
  openGraph: {
    title: "Google Ads Budget Guide for India 2026",
    description:
      "Plan your Google Ads budget for India in 2026. See minimum spends per industry, average CPCs, and a formula to calculate your exact monthly ad budget.",
    url: "https://www.mayankdigitallabs.in/blog/google-ads-budget-guide-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/577210/pexels-photo-577210.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Google Ads budget guide India - analytics dashboard on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Ads Budget Guide for India 2026",
    description:
      "Plan your Google Ads budget for India in 2026. See minimum spends per industry, average CPCs, and a formula to calculate your exact monthly ad budget.",
    images: [
      "https://images.pexels.com/photos/577210/pexels-photo-577210.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "google-ads-budget-guide-india-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

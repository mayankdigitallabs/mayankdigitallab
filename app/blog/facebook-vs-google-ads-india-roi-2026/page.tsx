import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Facebook vs Google Ads India 2026",
  description:
    "Facebook Ads or Google Ads, which gives better ROI for Indian businesses in 2026? Compare CPC, targeting, lead quality, festive spend and budget playbooks.",
  keywords: [
    "facebook ads vs google ads india",
    "meta ads vs google ads",
    "which is better facebook or google ads india",
    "ppc vs social ads india 2026",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/facebook-vs-google-ads-india-roi-2026",
  },
  openGraph: {
    title: "Facebook Ads vs Google Ads in India: ROI Guide 2026",
    description:
      "Facebook Ads or Google Ads, which gives better ROI for Indian businesses in 2026? Compare CPC, targeting, lead quality, festive spend and budget playbooks.",
    url: "https://www.mayankdigitallabs.in/blog/facebook-vs-google-ads-india-roi-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/6802049/pexels-photo-6802049.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Facebook Ads vs Google Ads India ROI comparison: smartphone showing social ads next to a laptop showing Google search ads",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Facebook Ads vs Google Ads in India: ROI Guide 2026",
    description:
      "Facebook Ads or Google Ads, which gives better ROI for Indian businesses in 2026? Compare CPC, targeting, lead quality, festive spend and budget playbooks.",
    images: [
      "https://images.pexels.com/photos/6802049/pexels-photo-6802049.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function FacebookVsGoogleAdsIndiaRoi2026Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "facebook-vs-google-ads-india-roi-2026.html"),
    "utf8",
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

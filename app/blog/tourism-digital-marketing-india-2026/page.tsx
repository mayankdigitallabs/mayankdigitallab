import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Tourism Digital Marketing India 2026 — Mayank Digital Labs",
  description:
    "Complete guide to digital marketing for tourism businesses in India. SEO, Google Ads & social media for hotels, tour operators & travel agencies in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/tourism-digital-marketing-india-2026",
  },
  openGraph: {
    title: "Tourism Digital Marketing India 2026",
    description:
      "Complete guide to digital marketing for tourism businesses in India. SEO, Google Ads & social media for hotels, tour operators & travel agencies in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/tourism-digital-marketing-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1134166/pexels-photo-1134166.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Tourism digital marketing India 2026 — hotels, travel agencies and tour operators",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tourism Digital Marketing India 2026",
    description:
      "Complete guide to digital marketing for tourism businesses in India. SEO, Google Ads & social media for hotels, tour operators & travel agencies in 2026.",
    images: [
      "https://images.pexels.com/photos/1134166/pexels-photo-1134166.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function TourismDigitalMarketingIndiaPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "tourism-digital-marketing-india-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

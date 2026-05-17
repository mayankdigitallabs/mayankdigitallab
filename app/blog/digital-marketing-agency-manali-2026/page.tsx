import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Manali 2026 — Mayank Digital Labs",
  description:
    "Digital marketing for hotels, adventure tour operators & local businesses in Manali. SEO & Google Ads to attract tourists from across India and abroad in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-manali-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Manali 2026",
    description:
      "Digital marketing for hotels, adventure tour operators & local businesses in Manali. SEO & Google Ads to attract tourists from across India and abroad in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-manali-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/31776512/pexels-photo-31776512.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Manali — Manali village with snowy Himalayan mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Manali 2026",
    description:
      "Digital marketing for hotels, adventure tour operators & local businesses in Manali. SEO & Google Ads to attract tourists from across India and abroad in 2026.",
    images: [
      "https://images.pexels.com/photos/31776512/pexels-photo-31776512.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingManaliPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-manali-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

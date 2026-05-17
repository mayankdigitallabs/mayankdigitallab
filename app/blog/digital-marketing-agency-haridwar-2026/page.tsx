import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Haridwar 2026 — Mayank Digital Labs",
  description:
    "Digital marketing agency in Haridwar for hotels, ashrams, tour operators & local businesses. SEO & Google Ads to attract pilgrims and tourists in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-haridwar-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Haridwar 2026",
    description:
      "Digital marketing agency in Haridwar for hotels, ashrams, tour operators & local businesses. SEO & Google Ads to attract pilgrims and tourists in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-haridwar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/8171698/pexels-photo-8171698.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Haridwar — pilgrims at Har Ki Pauri Ganga ghats",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Haridwar 2026",
    description:
      "Digital marketing agency in Haridwar for hotels, ashrams, tour operators & local businesses. SEO & Google Ads to attract pilgrims and tourists in 2026.",
    images: [
      "https://images.pexels.com/photos/8171698/pexels-photo-8171698.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingHaridwarPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-haridwar-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

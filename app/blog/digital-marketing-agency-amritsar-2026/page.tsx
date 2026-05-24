import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Amritsar 2026 — Mayank Digital Labs",
  description:
    "SEO & Google Ads for Amritsar's tourism, hospitality, and food brands. Rank #1 in Punjab, attract Golden Temple visitors, and grow your business online 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-amritsar-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Amritsar 2026",
    description:
      "SEO & Google Ads for Amritsar's tourism, hospitality, and food brands. Rank #1 in Punjab, attract Golden Temple visitors, and grow your business online 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-amritsar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184321/pexels-photo-3184321.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency amritsar — Punjab tourism and food business growing with digital marketing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Amritsar 2026",
    description:
      "Top digital marketing agency in Amritsar for SEO, Google Ads & AI automation. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184321/pexels-photo-3184321.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AmritsarPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-amritsar-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

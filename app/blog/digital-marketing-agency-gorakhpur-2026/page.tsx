import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Gorakhpur 2026",
  description: "Best digital marketing agency in Gorakhpur for SEO, Google Ads, website development & AI automation. Grow your Gorakhpur business online in 2026. Call now.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gorakhpur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Gorakhpur 2026",
    description: "Best digital marketing agency in Gorakhpur for SEO, Google Ads, website development & AI automation. Grow your Gorakhpur business online in 2026. Call now.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gorakhpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/35097920/pexels-photo-35097920.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Ancient North Indian temple architecture with a tall shikhara tower, reflecting the temple heritage central to Gorakhpur's pilgrimage economy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Gorakhpur 2026",
    description: "Best digital marketing agency in Gorakhpur for SEO, Google Ads, website development & AI automation. Grow your Gorakhpur business online in 2026. Call now.",
    images: ["https://images.pexels.com/photos/35097920/pexels-photo-35097920.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-gorakhpur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

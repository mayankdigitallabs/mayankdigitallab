import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Udupi 2026",
  description:
    "Digital marketing for Udupi restaurants, temple tourism, and education brands. SEO, Google Ads, and social media marketing for coastal Karnataka in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-udupi-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Udupi 2026 - Food & Tourism",
    description:
      "Digital marketing for Udupi restaurants, temple tourism, and education brands. SEO, Google Ads, and social media marketing for coastal Karnataka in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-udupi-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184413/pexels-photo-3184413.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Udupi, restaurant tourism coastal Karnataka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Udupi 2026 - Food & Tourism",
    description:
      "Digital marketing for Udupi restaurants, temple tourism, and education brands. SEO, Google Ads, and social media marketing for coastal Karnataka in 2026.",
    images: [
      "https://images.pexels.com/photos/3184413/pexels-photo-3184413.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function UdupiPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-udupi-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

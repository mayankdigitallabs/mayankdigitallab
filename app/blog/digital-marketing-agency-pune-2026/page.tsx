import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Pune 2026",
  description:
    "Digital marketing agency in Pune for IT companies, automotive brands, and education institutes. SEO, Google Ads, and performance marketing to grow your Pune business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pune-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Pune 2026 - IT & Education",
    description:
      "Digital marketing agency in Pune for IT companies, automotive brands, and education institutes. SEO, Google Ads, and performance marketing to grow your Pune business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pune-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3756706/pexels-photo-3756706.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Pune — Hinjewadi IT corridor education hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Pune 2026 - IT & Education",
    description:
      "Digital marketing agency in Pune for IT companies, automotive brands, and education institutes. SEO, Google Ads, and performance marketing to grow your Pune business in 2026.",
    images: [
      "https://images.pexels.com/photos/3756706/pexels-photo-3756706.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function PunePage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-pune-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

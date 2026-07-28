import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Dholpur 2026",
  description:
    "Digital marketing agency in Dholpur for red sandstone suppliers, stone carving units, hotels and local shops. SEO and Google Ads that bring calls in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dholpur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Dholpur 2026",
    description:
      "Digital marketing agency in Dholpur for red sandstone suppliers, stone carving units, hotels and local shops. SEO and Google Ads that bring calls in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dholpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/36966878/pexels-photo-36966878.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Dholpur red sandstone stone carving Chambal Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Dholpur 2026",
    description:
      "Digital marketing agency in Dholpur for red sandstone suppliers, stone carving units, hotels and local shops. SEO and Google Ads that bring calls in 2026.",
    images: [
      "https://images.pexels.com/photos/36966878/pexels-photo-36966878.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DholpurPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-dholpur-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
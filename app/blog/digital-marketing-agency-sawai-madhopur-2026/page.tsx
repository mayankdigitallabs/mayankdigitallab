import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Sawai Madhopur 2026",
  description:
    "Digital marketing agency in Sawai Madhopur for Ranthambore resorts, safari operators and homestays. Direct bookings, SEO and Google Ads for the 2026 season.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-sawai-madhopur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Sawai Madhopur 2026",
    description:
      "Digital marketing agency in Sawai Madhopur for Ranthambore resorts, safari operators and homestays. Direct bookings, SEO and Google Ads for the 2026 season.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-sawai-madhopur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/27960753/pexels-photo-27960753.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Sawai Madhopur Ranthambore resorts safari bookings Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Sawai Madhopur 2026",
    description:
      "Digital marketing agency in Sawai Madhopur for Ranthambore resorts, safari operators and homestays. Direct bookings, SEO and Google Ads for the 2026 season.",
    images: [
      "https://images.pexels.com/photos/27960753/pexels-photo-27960753.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function SawaiMadhopurPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-sawai-madhopur-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Jhunjhunu 2026",
  description:
    "Digital marketing agency in Jhunjhunu for Shekhawati heritage hotels, coaching institutes and local shops. Direct bookings, SEO and Google Ads for 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jhunjhunu-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Jhunjhunu 2026",
    description:
      "Digital marketing agency in Jhunjhunu for Shekhawati heritage hotels, coaching institutes and local shops. Direct bookings, SEO and Google Ads for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jhunjhunu-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/32485754/pexels-photo-32485754.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Jhunjhunu Shekhawati heritage hotels defence coaching Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Jhunjhunu 2026",
    description:
      "Digital marketing agency in Jhunjhunu for Shekhawati heritage hotels, coaching institutes and local shops. Direct bookings, SEO and Google Ads for 2026.",
    images: [
      "https://images.pexels.com/photos/32485754/pexels-photo-32485754.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function JhunjhunuPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-jhunjhunu-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
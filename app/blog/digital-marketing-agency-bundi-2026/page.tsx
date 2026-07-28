import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Bundi 2026",
  description:
    "Digital marketing agency in Bundi for boutique heritage stays, homestays, artists and local shops. Direct bookings, SEO and Google Ads that work in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bundi-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Bundi 2026",
    description:
      "Digital marketing agency in Bundi for boutique heritage stays, homestays, artists and local shops. Direct bookings, SEO and Google Ads that work in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bundi-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/29097522/pexels-photo-29097522.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Bundi stepwell heritage boutique stays art Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Bundi 2026",
    description:
      "Digital marketing agency in Bundi for boutique heritage stays, homestays, artists and local shops. Direct bookings, SEO and Google Ads that work in 2026.",
    images: [
      "https://images.pexels.com/photos/29097522/pexels-photo-29097522.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BundiPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-bundi-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
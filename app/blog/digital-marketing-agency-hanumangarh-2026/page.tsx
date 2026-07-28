import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Hanumangarh 2026",
  description:
    "Digital marketing agency in Hanumangarh for cotton ginners, agri traders, dealerships and local shops. SEO, Google Ads and WhatsApp that bring calls in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hanumangarh-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Hanumangarh 2026",
    description:
      "Digital marketing agency in Hanumangarh for cotton ginners, agri traders, dealerships and local shops. SEO, Google Ads and WhatsApp that bring calls in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hanumangarh-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/32859146/pexels-photo-32859146.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Hanumangarh cotton ginning agri trade Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Hanumangarh 2026",
    description:
      "Digital marketing agency in Hanumangarh for cotton ginners, agri traders, dealerships and local shops. SEO, Google Ads and WhatsApp that bring calls in 2026.",
    images: [
      "https://images.pexels.com/photos/32859146/pexels-photo-32859146.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function HanumangarhPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-hanumangarh-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
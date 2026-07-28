import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Nagaur 2026",
  description:
    "Digital marketing agency in Nagaur for Makrana marble suppliers, spice traders, hand tool units and local shops. SEO and Google Ads that bring calls in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-nagaur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Nagaur 2026",
    description:
      "Digital marketing agency in Nagaur for Makrana marble suppliers, spice traders, hand tool units and local shops. SEO and Google Ads that bring calls in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-nagaur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/32913713/pexels-photo-32913713.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Nagaur Makrana marble spice trade hand tools Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Nagaur 2026",
    description:
      "Digital marketing agency in Nagaur for Makrana marble suppliers, spice traders, hand tool units and local shops. SEO and Google Ads that bring calls in 2026.",
    images: [
      "https://images.pexels.com/photos/32913713/pexels-photo-32913713.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function NagaurPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-nagaur-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
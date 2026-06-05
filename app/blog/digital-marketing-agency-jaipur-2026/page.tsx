import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Jaipur 2026",
  description:
    "Digital marketing agency in Jaipur for tourism businesses, gem and jewelry exporters, and handicraft sellers. SEO and Google Ads for Pink City business growth in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jaipur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Jaipur 2026 - Pink City Tourism",
    description:
      "Digital marketing agency in Jaipur for tourism businesses, gem and jewelry exporters, and handicraft sellers. SEO and Google Ads for Pink City business growth in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jaipur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3581369/pexels-photo-3581369.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Jaipur — Pink City palace hotel tourism destination",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Jaipur 2026 - Pink City Tourism",
    description:
      "Digital marketing agency in Jaipur for tourism businesses, gem and jewelry exporters, and handicraft sellers. SEO and Google Ads for Pink City business growth in 2026.",
    images: [
      "https://images.pexels.com/photos/3581369/pexels-photo-3581369.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function JaipurPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-jaipur-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Bikaner 2026",
  description:
    "Digital marketing agency in Bikaner for Bikaner bhujia brands, camel wool textiles, and salt production. SEO and Google Ads to grow your Bikaner business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bikaner-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Bikaner 2026 - Bhujia and Tourism",
    description:
      "Digital marketing agency in Bikaner for Bikaner bhujia brands, camel wool textiles, and salt production. SEO and Google Ads to grow your Bikaner business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bikaner-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184366/pexels-photo-3184366.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Bikaner bhujia namkeen brands camel wool Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Bikaner 2026 - Bhujia and Tourism",
    description:
      "Digital marketing agency in Bikaner for Bikaner bhujia brands, camel wool textiles, and salt production. SEO and Google Ads to grow your Bikaner business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184366/pexels-photo-3184366.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BikanerPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-bikaner-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

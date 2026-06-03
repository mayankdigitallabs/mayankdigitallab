import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Ranchi - Mayank Digital Labs",
  description:
    "Best digital marketing agency in Ranchi. SEO, Google Ads, website design & AI automation for Ranchi businesses. Free consultation available. Call now!",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/ranchi",
  },
  openGraph: {
    title: "Digital Marketing Agency in Ranchi - Mayank Digital Labs",
    description:
      "Best digital marketing agency in Ranchi. SEO, Google Ads, website design & AI automation for Ranchi businesses. Free consultation available.",
    url: "https://www.mayankdigitallabs.in/ranchi",
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital marketing agency in Ranchi Jharkhand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Ranchi - Mayank Digital Labs",
    description:
      "SEO, website design & AI automation for Ranchi businesses. Free consultation!",
    images: [
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function RanchiPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ranchi.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

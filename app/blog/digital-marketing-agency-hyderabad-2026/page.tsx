import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Hyderabad 2026",
  description:
    "Digital marketing agency in Hyderabad for HITEC City IT firms, pharma companies, and jewelry exporters. SEO and Google Ads to grow your Hyderabad brand in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hyderabad-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Hyderabad 2026 - IT & Pharma",
    description:
      "Digital marketing agency in Hyderabad for HITEC City IT firms, pharma companies, and jewelry exporters. SEO and Google Ads to grow your Hyderabad brand in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hyderabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Hyderabad — HITEC City IT park pharma corridor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Hyderabad 2026 - IT & Pharma",
    description:
      "Digital marketing agency in Hyderabad for HITEC City IT firms, pharma companies, and jewelry exporters. SEO and Google Ads to grow your Hyderabad brand in 2026.",
    images: [
      "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function HyderabadPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-hyderabad-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

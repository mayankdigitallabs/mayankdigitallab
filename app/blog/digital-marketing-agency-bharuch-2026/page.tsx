import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Bharuch 2026",
  description:
    "Digital marketing agency in Bharuch for petrochemical firms, GIDC exporters, and port businesses. SEO and Google Ads to grow your Bharuch business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bharuch-2026",
  },
  openGraph: {
    title: "Digital Marketing Bharuch 2026 - Petrochemicals & Port Trade",
    description:
      "Digital marketing agency in Bharuch for petrochemical firms, GIDC exporters, and port businesses. SEO and Google Ads to grow your Bharuch business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bharuch-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184403/pexels-photo-3184403.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Bharuch Gujarat — GIDC Ankleshwar petrochemical and Narmada port trade hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Bharuch 2026 - Petrochemicals & Port Trade",
    description:
      "Digital marketing agency in Bharuch for petrochemical firms, GIDC exporters, and port businesses. SEO and Google Ads to grow your Bharuch business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184403/pexels-photo-3184403.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BharuchPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-bharuch-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

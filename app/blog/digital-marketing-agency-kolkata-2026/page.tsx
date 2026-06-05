import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Kolkata 2026",
  description:
    "Digital marketing agency in Kolkata for wholesale traders, Salt Lake IT firms, and education brands. SEO, Google Ads, and lead generation for Kolkata businesses in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kolkata-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Kolkata 2026 - Trade & IT",
    description:
      "Digital marketing agency in Kolkata for wholesale traders, Salt Lake IT firms, and education brands. SEO, Google Ads, and lead generation for Kolkata businesses in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kolkata-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Kolkata — Howrah Bridge wholesale trade city",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Kolkata 2026 - Trade & IT",
    description:
      "Digital marketing agency in Kolkata for wholesale traders, Salt Lake IT firms, and education brands. SEO, Google Ads, and lead generation for Kolkata businesses in 2026.",
    images: [
      "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function KolkataPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-kolkata-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

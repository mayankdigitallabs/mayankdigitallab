import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Gandhinagar 2026",
  description:
    "Digital marketing in Gandhinagar for GIFT City fintechs, IT firms, and government suppliers. SEO and Google Ads to grow your Gandhinagar business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gandhinagar-2026",
  },
  openGraph: {
    title: "Digital Marketing Gandhinagar 2026 - GIFT City & IT Firms",
    description:
      "Digital marketing in Gandhinagar for GIFT City fintechs, IT firms, and government suppliers. SEO and Google Ads to grow your Gandhinagar business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gandhinagar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/19570444/pexels-photo-19570444.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Modern glass office towers in an urban downtown district, representing the institutional business environment of Gandhinagar's GIFT City",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Gandhinagar 2026 - GIFT City & IT Firms",
    description:
      "Digital marketing in Gandhinagar for GIFT City fintechs, IT firms, and government suppliers. SEO and Google Ads to grow your Gandhinagar business in 2026.",
    images: [
      "https://images.pexels.com/photos/19570444/pexels-photo-19570444.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function GandhinagarPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-gandhinagar-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

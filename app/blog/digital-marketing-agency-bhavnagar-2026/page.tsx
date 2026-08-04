import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Bhavnagar 2026",
  description:
    "Digital marketing agency in Bhavnagar for ship-breaking yards, cotton traders, and chemical firms. SEO and Google Ads to grow your Bhavnagar business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bhavnagar-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Bhavnagar 2026 - Alang & Trade",
    description:
      "Digital marketing agency in Bhavnagar for ship-breaking yards, cotton traders, and chemical firms. SEO and Google Ads to grow your Bhavnagar business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bhavnagar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/37470610/pexels-photo-37470610.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Large cargo ship beached on shore, representing the ship-breaking industry near Bhavnagar's Alang yard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Bhavnagar 2026 - Alang & Trade",
    description:
      "Digital marketing agency in Bhavnagar for ship-breaking yards, cotton traders, and chemical firms. SEO and Google Ads to grow your Bhavnagar business in 2026.",
    images: [
      "https://images.pexels.com/photos/37470610/pexels-photo-37470610.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BhavnagarPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-bhavnagar-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

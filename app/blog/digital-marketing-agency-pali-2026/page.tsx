import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Pali 2026",
  description:
    "Digital marketing agency in Pali for textile dyeing units, cotton weaving exports, and Ranakpur Jain temple tourism. SEO and Google Ads to grow your Pali business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pali-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Pali 2026 - Textile Dyeing Hub",
    description:
      "Digital marketing agency in Pali for textile dyeing units, cotton weaving exports, and Ranakpur Jain temple tourism. SEO and Google Ads to grow your Pali business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pali-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184373/pexels-photo-3184373.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Pali textile dyeing cotton weaving Ranakpur tourism Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Pali 2026 - Textile Dyeing Hub",
    description:
      "Digital marketing agency in Pali for textile dyeing units, cotton weaving exports, and Ranakpur Jain temple tourism. SEO and Google Ads to grow your Pali business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184373/pexels-photo-3184373.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function PaliPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-pali-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

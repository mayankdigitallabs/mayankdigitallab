import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Mysore 2026",
  description:
    "Digital marketing agency in Mysore for Dasara tourism brands, silk saree exporters, and IT firms. SEO and Google Ads to grow your Mysore business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mysore-2026",
  },
  openGraph: {
    title: "Digital Marketing Mysore 2026 - Tourism, Silk & IT",
    description:
      "Digital marketing agency in Mysore for Dasara tourism brands, silk saree exporters, and IT firms. SEO and Google Ads to grow your Mysore business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-mysore-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184404/pexels-photo-3184404.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Mysore Karnataka, Dasara heritage tourism and silk saree export hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Mysore 2026 - Tourism, Silk & IT",
    description:
      "Digital marketing agency in Mysore for Dasara tourism brands, silk saree exporters, and IT firms. SEO and Google Ads to grow your Mysore business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184404/pexels-photo-3184404.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function MysorePage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-mysore-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

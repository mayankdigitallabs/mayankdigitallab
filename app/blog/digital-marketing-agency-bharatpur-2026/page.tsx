import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Bharatpur 2026",
  description:
    "Digital marketing agency in Bharatpur for Keoladeo Bird Sanctuary tourism, Agra gateway travel, and glass industry. SEO and Google Ads to grow your Bharatpur business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bharatpur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Bharatpur 2026 - Keoladeo Tourism",
    description:
      "Digital marketing agency in Bharatpur for Keoladeo Bird Sanctuary tourism, Agra gateway travel, and glass industry. SEO and Google Ads to grow your Bharatpur business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bharatpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184372/pexels-photo-3184372.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Bharatpur Keoladeo Bird Sanctuary tourism glass industry Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Bharatpur 2026 - Keoladeo Tourism",
    description:
      "Digital marketing agency in Bharatpur for Keoladeo Bird Sanctuary tourism, Agra gateway travel, and glass industry. SEO and Google Ads to grow your Bharatpur business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184372/pexels-photo-3184372.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BharatpurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-bharatpur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

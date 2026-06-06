import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Belgaum 2026",
  description:
    "Digital marketing agency in Belgaum for auto part makers, sugar mills, and growing IT firms. SEO and Google Ads to grow your Belagavi business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-belgaum-2026",
  },
  openGraph: {
    title: "Digital Marketing Belgaum 2026 - Auto, Sugar & IT",
    description:
      "Digital marketing agency in Belgaum for auto part makers, sugar mills, and growing IT firms. SEO and Google Ads to grow your Belagavi business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-belgaum-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184408/pexels-photo-3184408.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Belgaum Belagavi Karnataka, auto components and sugar industry hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Belgaum 2026 - Auto, Sugar & IT",
    description:
      "Digital marketing agency in Belgaum for auto part makers, sugar mills, and growing IT firms. SEO and Google Ads to grow your Belagavi business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184408/pexels-photo-3184408.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BelgaumPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-belgaum-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

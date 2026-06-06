import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Dharwad 2026",
  description:
    "Digital marketing agency in Dharwad for educational institutions, Dharwad pedha businesses, and agri firms. SEO and Google Ads to grow your business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dharwad-2026",
  },
  openGraph: {
    title: "Digital Marketing Dharwad 2026 - Education, Pedha & Agri",
    description:
      "Digital marketing agency in Dharwad for educational institutions, Dharwad pedha businesses, and agri firms. SEO and Google Ads to grow your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dharwad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184406/pexels-photo-3184406.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Dharwad Karnataka, education city with Karnataka University and Dharwad pedha",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Dharwad 2026 - Education, Pedha & Agri",
    description:
      "Digital marketing agency in Dharwad for educational institutions, Dharwad pedha businesses, and agri firms. SEO and Google Ads to grow your business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184406/pexels-photo-3184406.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DharwadPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-dharwad-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

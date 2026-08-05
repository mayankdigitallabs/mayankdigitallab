import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Davangere 2026",
  description:
    "Digital marketing for Davangere textile mills, power loom units, and cotton traders. SEO, Google Ads, social media to grow your Davangere business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-davangere-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Davangere 2026",
    description:
      "Digital marketing for Davangere textile mills, power loom units, and cotton traders. SEO, Google Ads, social media to grow your Davangere business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-davangere-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/32399719/pexels-photo-32399719.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Textile factory workers operating a power loom machine, representing Davangere's power loom and cotton trade economy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Davangere 2026",
    description:
      "Digital marketing for Davangere textile mills, power loom units, and cotton traders. SEO, Google Ads, social media to grow your Davangere business in 2026.",
    images: [
      "https://images.pexels.com/photos/32399719/pexels-photo-32399719.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DavangerePage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-davangere-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

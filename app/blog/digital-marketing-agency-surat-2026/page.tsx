import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Surat 2026",
  description:
    "Digital marketing agency in Surat for diamond polishing units, textile exporters, and IT parks. SEO and Google Ads to grow your Surat business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-surat-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Surat 2026 - Diamonds & Textiles",
    description:
      "Digital marketing agency in Surat for diamond polishing units, textile exporters, and IT parks. SEO and Google Ads to grow your Surat business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-surat-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Surat — diamond polishing textile export hub Gujarat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Surat 2026 - Diamonds & Textiles",
    description:
      "Digital marketing agency in Surat for diamond polishing units, textile exporters, and IT parks. SEO and Google Ads to grow your Surat business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function SuratPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-surat-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

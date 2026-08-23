import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Ajmer 2026",
  description:
    "Digital marketing agency in Ajmer for Dargah Sharif tourism, marble mining, and oilseed trade. SEO and Google Ads to grow your Ajmer business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ajmer-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Ajmer 2026 - Pilgrimage Tourism",
    description:
      "Digital marketing agency in Ajmer for Dargah Sharif tourism, marble mining, and oilseed trade. SEO and Google Ads to grow your Ajmer business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-ajmer-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/16738847/pexels-photo-16738847.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Pushkar Lake ghats near Ajmer - the pilgrimage site that anchors the region's tourism economy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Ajmer 2026 - Pilgrimage Tourism",
    description:
      "Digital marketing agency in Ajmer for Dargah Sharif tourism, marble mining, and oilseed trade. SEO and Google Ads to grow your Ajmer business in 2026.",
    images: [
      "https://images.pexels.com/photos/16738847/pexels-photo-16738847.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AjmerPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-ajmer-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

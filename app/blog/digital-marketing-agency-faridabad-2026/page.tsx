import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Faridabad NCR 2026",
  description:
    "SEO, Google Ads & B2B marketing for Faridabad's manufacturers, real estate developers & NCR businesses. Grow leads in the competitive NCR market in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-faridabad-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Faridabad 2026",
    description:
      "SEO, Google Ads & B2B marketing for Faridabad's manufacturers, real estate developers & NCR businesses. Grow leads in the competitive NCR market in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-faridabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184332/pexels-photo-3184332.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Faridabad NCR - Manufacturing and real estate business growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Faridabad 2026",
    description:
      "SEO, Google Ads & B2B marketing for Faridabad's manufacturers, real estate developers & NCR businesses. Grow leads in the competitive NCR market in 2026.",
    images: [
      "https://images.pexels.com/photos/3184332/pexels-photo-3184332.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingFaridabadPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-faridabad-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

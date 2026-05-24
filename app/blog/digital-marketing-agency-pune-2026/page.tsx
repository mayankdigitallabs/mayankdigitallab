import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Pune 2026 — Mayank Digital Labs",
  description:
    "Digital marketing agency in Pune — SEO, Google Ads, web design & AI automation. Pune businesses trust Mayank Digital Labs to grow leads and sales in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pune-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Pune 2026",
    description:
      "Digital marketing agency in Pune — SEO, Google Ads, web design & AI automation. Pune businesses trust Mayank Digital Labs to grow leads and sales in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pune-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184300/pexels-photo-3184300.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency pune — business team growing leads with digital marketing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Pune 2026",
    description:
      "Top digital marketing agency in Pune for SEO, Google Ads & AI automation. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184300/pexels-photo-3184300.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function PunePage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-pune-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

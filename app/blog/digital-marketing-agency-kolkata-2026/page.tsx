import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Kolkata 2026 — Mayank Digital Labs",
  description:
    "Digital marketing agency in Kolkata — SEO, Google Ads, web design & AI automation. Kolkata businesses trust Mayank Digital Labs to grow leads online 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kolkata-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Kolkata 2026",
    description:
      "Digital marketing agency in Kolkata — SEO, Google Ads, web design & AI automation. Kolkata businesses trust Mayank Digital Labs to grow leads online 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kolkata-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184309/pexels-photo-3184309.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency kolkata — East India business team growing with SEO and digital ads",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Kolkata 2026",
    description:
      "Top digital marketing agency in Kolkata for SEO, Google Ads & AI automation. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184309/pexels-photo-3184309.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function KolkataPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-kolkata-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

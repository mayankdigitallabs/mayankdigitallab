import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Hyderabad 2026 — Mayank Digital Labs",
  description:
    "SEO & Google Ads for Hyderabad's HITEC City startups, pharma firms & real estate. Rank higher, attract quality leads, and scale your business online in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hyderabad-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Hyderabad 2026",
    description:
      "SEO & Google Ads for Hyderabad's HITEC City startups, pharma firms & real estate. Rank higher, attract quality leads, and scale your business online in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-hyderabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184303/pexels-photo-3184303.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency hyderabad — IT team growing HITEC City businesses with SEO and digital ads",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Hyderabad 2026",
    description:
      "Top digital marketing agency in Hyderabad for SEO, Google Ads & AI automation. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184303/pexels-photo-3184303.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function HyderabadPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-hyderabad-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

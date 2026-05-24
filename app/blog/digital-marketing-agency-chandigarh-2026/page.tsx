import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Chandigarh 2026 — Mayank Digital Labs",
  description:
    "SEO & Google Ads for Chandigarh's real estate, IT, and healthcare firms across the Tricity. Rank higher, generate leads, and grow your business online 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-chandigarh-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Chandigarh 2026",
    description:
      "SEO & Google Ads for Chandigarh's real estate, IT, and healthcare firms across the Tricity. Rank higher, generate leads, and grow your business online 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-chandigarh-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184315/pexels-photo-3184315.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency chandigarh — Tricity business team growing with SEO and digital ads",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Chandigarh 2026",
    description:
      "Top digital marketing agency in Chandigarh for SEO, Google Ads & AI automation. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184315/pexels-photo-3184315.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function ChandigarhPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-chandigarh-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

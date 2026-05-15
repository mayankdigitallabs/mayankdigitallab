import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Lohardaga 2026 — Mayank Digital Labs",
  description: "Digital marketing agency serving Lohardaga businesses. SEO, website design & Google Ads to help small businesses in Lohardaga grow online in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-lohardaga-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Lohardaga 2026",
    description: "Digital marketing agency serving Lohardaga businesses. SEO, website design & Google Ads to help small businesses in Lohardaga grow online in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-lohardaga-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3182748/pexels-photo-3182748.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital marketing agency in Lohardaga — Mayank Digital Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Lohardaga 2026",
    description: "Digital marketing agency serving Lohardaga businesses. SEO, website design & Google Ads to help small businesses in Lohardaga grow online in 2026.",
    images: ["https://images.pexels.com/photos/3182748/pexels-photo-3182748.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function DigitalMarketingAgencyLohardagaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-lohardaga-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

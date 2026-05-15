import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Gaya 2026 — Mayank Digital Labs",
  description: "Digital marketing agency in Gaya, Bihar. SEO, website development, Google Ads & social media marketing for local businesses in Gaya. Free consultation.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gaya-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Gaya 2026",
    description: "Digital marketing agency in Gaya, Bihar. SEO, website development, Google Ads & social media marketing for local businesses in Gaya. Free consultation.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gaya-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181517/pexels-photo-1181517.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital marketing agency in Gaya Bihar — Mayank Digital Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Gaya 2026",
    description: "Digital marketing agency in Gaya, Bihar. SEO, website development, Google Ads & social media marketing for local businesses in Gaya. Free consultation.",
    images: ["https://images.pexels.com/photos/1181517/pexels-photo-1181517.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-gaya-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

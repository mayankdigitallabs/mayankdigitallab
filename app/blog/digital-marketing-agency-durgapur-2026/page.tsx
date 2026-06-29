import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Durgapur 2026",
  description: "Digital marketing for Durgapur steel plants, engineering SMEs, NIT coaching, and SMB brands. SEO and Google Ads to grow your Durgapur business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-durgapur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Durgapur 2026",
    description: "Digital marketing for Durgapur steel plants, engineering SMEs, NIT coaching, and SMB brands. SEO and Google Ads to grow your Durgapur business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-durgapur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184446/pexels-photo-3184446.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Durgapur DSP steel engineering SMEs NIT coaching ADDA West Bengal",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Durgapur 2026",
    description: "Digital marketing for Durgapur steel plants, engineering SMEs, NIT coaching, and SMB brands. SEO and Google Ads to grow your Durgapur business in 2026.",
    images: ["https://images.pexels.com/photos/3184446/pexels-photo-3184446.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function DurgapurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-durgapur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Howrah 2026",
  description: "Digital marketing for Howrah light engineering SMEs, foundries, jute mills, and real estate brands. SEO and Google Ads to grow Howrah businesses in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-howrah-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Howrah 2026",
    description: "Digital marketing for Howrah light engineering SMEs, foundries, jute mills, and real estate brands. SEO and Google Ads to grow Howrah businesses in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-howrah-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184447/pexels-photo-3184447.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Howrah light engineering foundries jute mills real estate Hooghly West Bengal",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Howrah 2026",
    description: "Digital marketing for Howrah light engineering SMEs, foundries, jute mills, and real estate brands. SEO and Google Ads to grow Howrah businesses in 2026.",
    images: ["https://images.pexels.com/photos/3184447/pexels-photo-3184447.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function HowrahPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-howrah-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

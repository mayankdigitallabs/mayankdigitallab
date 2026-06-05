import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Pathankot 2026",
  description: "Digital marketing agency in Pathankot for hotel marketing, gateway tourism, and travel agencies. SEO and Google Ads to grow your Pathankot business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pathankot-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Pathankot 2026 - Tourism Gateway",
    description: "Digital marketing agency in Pathankot for hotel marketing, gateway tourism, and travel agencies. SEO and Google Ads to grow your Pathankot business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-pathankot-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184349/pexels-photo-3184349.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Pathankot gateway tourism to Himachal and J&K",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Pathankot 2026 - Tourism Gateway",
    description: "Digital marketing agency in Pathankot for hotel marketing, gateway tourism, and travel agencies. SEO and Google Ads to grow your Pathankot business in 2026.",
    images: ["https://images.pexels.com/photos/3184349/pexels-photo-3184349.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function PathankotPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-pathankot-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Indore 2026",
  description: "Digital marketing agency in Indore for food brands, auto parts, and IT companies. SEO, Meta Ads, and performance marketing to grow your Indore business.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-indore-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Indore 2026",
    description: "Digital marketing agency in Indore for food brands, auto parts, and IT companies. SEO, Meta Ads, and performance marketing to grow your Indore business.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-indore-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/39478100/pexels-photo-39478100.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Indore food brand IT company Super Corridor",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Indore 2026",
    description: "Digital marketing agency in Indore for food brands, auto parts, and IT companies. SEO, Meta Ads, and performance marketing to grow your Indore business.",
    images: ["https://images.pexels.com/photos/39478100/pexels-photo-39478100.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function IndorePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-indore-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

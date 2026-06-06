import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Erode 2026",
  description: "Digital marketing agency in Erode for turmeric traders and textile dyeing units. SEO and Google Ads to grow your Erode business in Tamil Nadu in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-erode-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Erode 2026",
    description: "Digital marketing agency in Erode for turmeric traders and textile dyeing units. SEO and Google Ads to grow your Erode business in Tamil Nadu in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-erode-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184420/pexels-photo-3184420.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Erode digital marketing agency turmeric trade textile Tamil Nadu",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Erode 2026",
    description: "Digital marketing agency in Erode for turmeric traders and textile dyeing units. SEO and Google Ads to grow your Erode business in Tamil Nadu in 2026.",
    images: ["https://images.pexels.com/photos/3184420/pexels-photo-3184420.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function ErodePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-erode-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

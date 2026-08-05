import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Gwalior 2026",
  description: "Digital marketing agency in Gwalior for tourism, garment manufacturers, and pharma companies. SEO and Google Ads to grow your Gwalior business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gwalior-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Gwalior 2026",
    description: "Digital marketing agency in Gwalior for tourism, garment manufacturers, and pharma companies. SEO and Google Ads to grow your Gwalior business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-gwalior-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/4164281/pexels-photo-4164281.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Aerial view of the historic Gwalior Fort perched on its hilltop, Madhya Pradesh",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Gwalior 2026",
    description: "Digital marketing agency in Gwalior for tourism, garment manufacturers, and pharma companies. SEO and Google Ads to grow your Gwalior business in 2026.",
    images: ["https://images.pexels.com/photos/4164281/pexels-photo-4164281.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function GwaliorPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-gwalior-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

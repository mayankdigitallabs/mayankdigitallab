import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Akola 2026",
  description: "Digital marketing agency in Akola for cotton traders, soybean dealers, and agri-commodity businesses. SEO, Google Ads, and web development for Akola in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-akola-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Akola 2026",
    description: "Digital marketing agency in Akola for cotton traders, soybean dealers, and agri-commodity businesses. SEO, Google Ads, and web development for Akola in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-akola-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/13924887/pexels-photo-13924887.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Cotton field with harvester near Akola, Vidarbha's cotton trading hub",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Akola 2026",
    description: "Digital marketing agency in Akola for cotton traders, soybean dealers, and agri-commodity businesses. SEO, Google Ads, and web development for Akola in 2026.",
    images: ["https://images.pexels.com/photos/13924887/pexels-photo-13924887.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function AkolaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-akola-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

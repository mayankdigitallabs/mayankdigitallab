import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Jhansi 2026",
  description: "Digital marketing agency in Jhansi for historical tourism, defence businesses, and Bundelkhand agri-exports. SEO and Google Ads for Jhansi businesses 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jhansi-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Jhansi 2026 - Bundelkhand",
    description: "Digital marketing agency in Jhansi for historical tourism, defence businesses, and Bundelkhand agri-exports. SEO and Google Ads for Jhansi businesses 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jhansi-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/20000867/pexels-photo-20000867.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Raja Mahal, a historic palace in Jhansi, Uttar Pradesh, reflecting the city's Bundelkhand heritage tourism",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Jhansi 2026 - Bundelkhand",
    description: "Digital marketing agency in Jhansi for historical tourism, defence businesses, and Bundelkhand agri-exports. SEO and Google Ads for Jhansi businesses 2026.",
    images: ["https://images.pexels.com/photos/20000867/pexels-photo-20000867.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function JhansiPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-jhansi-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

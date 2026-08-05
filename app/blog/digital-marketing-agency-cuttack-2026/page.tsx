import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Cuttack 2026",
  description: "Digital marketing for Cuttack silver filigree showrooms, textile mills, food processors, and government suppliers. SEO and Google Ads for 2026 growth.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-cuttack-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Cuttack 2026",
    description: "Digital marketing for Cuttack silver filigree showrooms, textile mills, food processors, and government suppliers. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-cuttack-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/15955332/pexels-photo-15955332.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Artisan working with silver and flame to craft handmade filigree jewelry, representing Cuttack's Tarakasi silver craft",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Cuttack 2026",
    description: "Digital marketing for Cuttack silver filigree showrooms, textile mills, food processors, and government suppliers. SEO and Google Ads for 2026 growth.",
    images: ["https://images.pexels.com/photos/15955332/pexels-photo-15955332.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function CuttackPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-cuttack-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

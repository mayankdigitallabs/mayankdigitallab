import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Rourkela 2026",
  description: "Digital marketing for Rourkela SAIL steel suppliers, NIT-linked B2B firms, Dokra craft exporters, and mining services. SEO and Google Ads in 2026 growth.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-rourkela-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Rourkela 2026",
    description: "Digital marketing for Rourkela SAIL steel suppliers, NIT-linked B2B firms, Dokra craft exporters, and mining services. SEO and Google Ads in 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-rourkela-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184450/pexels-photo-3184450.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Rourkela SAIL steel NIT Rourkela Dokra craft mining Sundargarh Odisha",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Rourkela 2026",
    description: "Digital marketing for Rourkela SAIL steel suppliers, NIT-linked B2B firms, Dokra craft exporters, and mining services. SEO and Google Ads in 2026 growth.",
    images: ["https://images.pexels.com/photos/3184450/pexels-photo-3184450.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function RourkelaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-rourkela-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

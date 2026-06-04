import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Bhilwara 2026",
  description:
    "SEO & digital marketing for Bhilwara's textile mills and fabric exporters. Rank for buyer searches, generate B2B leads, and grow export orders online in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bhilwara-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Bhilwara 2026 - Textile B2B SEO",
    description:
      "SEO & digital marketing for Bhilwara's textile mills and fabric exporters. Rank for buyer searches, generate B2B leads, and grow export orders online in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bhilwara-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Bhilwara - textile manufacturing and B2B export business growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Bhilwara 2026 - Textile B2B SEO",
    description:
      "SEO & digital marketing for Bhilwara textile mills and fabric exporters. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BhilwaraPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-bhilwara-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

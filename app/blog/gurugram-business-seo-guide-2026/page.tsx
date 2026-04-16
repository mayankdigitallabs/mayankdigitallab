import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Top 5 Reasons Your Gurugram Business Needs SEO in 2026",
  description: "Top 5 reasons your Gurugram business needs SEO in 2026. Learn how local SEO drives real customers, beats competitors, and grows revenue fast.",
  alternates: {
    canonical: "https://mayankdigitallab.vercel.app/blog/gurugram-business-seo-guide-2026",
  },
  openGraph: {
    title: "Top 5 Reasons Your Gurugram Business Needs SEO in 2026",
    description: "Top 5 reasons your Gurugram business needs SEO in 2026. Learn how local SEO drives real customers, beats competitors, and grows revenue fast.",
    url: "https://mayankdigitallab.vercel.app/blog/gurugram-business-seo-guide-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Gurugram business SEO — team reviewing digital marketing strategy on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Top 5 Reasons Your Gurugram Business Needs SEO in 2026",
    description: "Top 5 reasons your Gurugram business needs SEO in 2026. Learn how local SEO drives real customers, beats competitors, and grows revenue fast.",
    images: ["https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function GurgaonSEOPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "gurugram-business-seo-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

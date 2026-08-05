import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Gurugram Business SEO Guide 2026",
  description: "Top 5 reasons your Gurugram business needs SEO in 2026. Local SEO drives real customers, beats top competitors, and grows your revenue fast - start now.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/gurugram-business-seo-guide-2026",
  },
  openGraph: {
    title: "Gurugram Business SEO Guide 2026: Top 5 Reasons",
    description: "Top 5 reasons your Gurugram business needs SEO in 2026. Local SEO drives real customers, beats top competitors, and grows your revenue fast - start now.",
    url: "https://www.mayankdigitallabs.in/blog/gurugram-business-seo-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Gurugram business SEO: team reviewing digital marketing strategy on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gurugram Business SEO Guide 2026: Top 5 Reasons",
    description: "Top 5 reasons your Gurugram business needs SEO in 2026. Local SEO drives real customers, beats top competitors, and grows your revenue fast - start now.",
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

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "SEO vs GEO 2026 India",
  description:
    "SEO gets you on Google. GEO gets you cited by AI. Learn the difference between SEO and Generative Engine Optimization, and which your business needs in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/seo-vs-geo-2026",
  },
  openGraph: {
    title: "SEO vs GEO 2026: Difference and Which You Need",
    description:
      "SEO gets you on Google. GEO gets you cited by AI. Learn the difference between SEO and Generative Engine Optimization, and which your business needs in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/seo-vs-geo-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/5882683/pexels-photo-5882683.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "SEO vs GEO 2026: laptop showing search analytics in a modern workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO vs GEO 2026: Difference and Which You Need",
    description:
      "SEO gets you on Google. GEO gets you cited by AI. Learn the difference between SEO and Generative Engine Optimization, and which your business needs in 2026.",
    images: [
      "https://images.pexels.com/photos/5882683/pexels-photo-5882683.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function SeoVsGeo2026Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "seo-vs-geo-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

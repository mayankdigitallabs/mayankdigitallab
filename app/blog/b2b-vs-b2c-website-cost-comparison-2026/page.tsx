import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "B2B vs B2C Website Cost in 2026",
  description:
    "WordPress, Shopify, custom code, BigCommerce, Magento, Webflow compared. Real B2B vs B2C website cost, hidden fees, and total ownership numbers for 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/b2b-vs-b2c-website-cost-comparison-2026",
  },
  openGraph: {
    title: "B2B vs B2C Website Cost 2026: Shopify, WordPress & More",
    description:
      "WordPress, Shopify, custom code, BigCommerce, Magento, Webflow compared. Real B2B vs B2C website cost, hidden fees, and total ownership numbers for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/b2b-vs-b2c-website-cost-comparison-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/669996/pexels-photo-669996.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "B2B vs B2C website cost comparison across WordPress, Shopify, custom code, BigCommerce for 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "B2B vs B2C Website Cost 2026: Shopify, WordPress & More",
    description:
      "WordPress, Shopify, custom code, BigCommerce, Magento, Webflow compared. Real B2B vs B2C website cost, hidden fees, and total ownership numbers for 2026.",
    images: [
      "https://images.pexels.com/photos/669996/pexels-photo-669996.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function B2bVsB2cWebsiteCostComparison2026Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "b2b-vs-b2c-website-cost-comparison-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

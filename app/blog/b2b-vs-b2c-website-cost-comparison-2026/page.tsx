import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Real B2B vs B2C Website Cost 2026",
  description:
    "B2B builds cost $5K to $500K, B2C from $1.5K. Compare 11 platforms: Shopify, WordPress, BigCommerce, Magento, custom code with real 2026 prices and fees.",
  keywords: [
    "shopify vs wordpress cost 2026",
    "b2b website development cost 2026",
    "b2c website development cost 2026",
    "ecommerce platform comparison 2026",
    "shopify plus pricing 2026",
    "bigcommerce vs shopify b2b",
    "magento adobe commerce pricing",
    "custom code website cost",
    "wordpress vs shopify 2026",
    "headless commerce cost 2026",
    "website development cost india",
    "webflow vs framer 2026",
    "wix studio pricing 2026",
    "best ecommerce platform 2026",
    "ecommerce website cost comparison"
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/b2b-vs-b2c-website-cost-comparison-2026",
  },
  openGraph: {
    title: "B2B vs B2C Website Cost 2026: 11 Platforms Compared",
    description:
      "B2B builds cost $5K to $500K, B2C from $1.5K. Compare 11 platforms: Shopify, WordPress, BigCommerce, Magento, custom code with real 2026 prices and fees.",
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
    title: "B2B vs B2C Website Cost 2026: 11 Platforms Compared",
    description:
      "B2B builds cost $5K to $500K, B2C from $1.5K. Compare 11 platforms: Shopify, WordPress, BigCommerce, Magento, custom code with real 2026 prices and fees.",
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

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "WordPress vs Shopify vs Custom 2026",
  description:
    "WordPress, Shopify, custom code compared for Indian businesses. INR + USD costs, B2B vs B2C, hidden fees, decision framework, real examples. Pick the right platform.",
  keywords: [
    "wordpress vs shopify india",
    "wordpress vs custom website",
    "shopify vs custom code",
    "best platform for business website india",
    "woocommerce vs shopify cost",
    "shopify cost india 2026",
    "wordpress development cost india",
    "custom website cost india",
    "shopify plus india pricing",
    "ecommerce platform india 2026",
    "business website platform comparison",
    "which is better wordpress or shopify",
    "website development platform india"
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/wordpress-vs-shopify-vs-custom-code-india-2026",
  },
  openGraph: {
    title: "WordPress vs Shopify vs Custom Code 2026: India Pricing Guide",
    description:
      "WordPress, Shopify, custom code compared for Indian businesses. INR + USD costs, B2B vs B2C, hidden fees, decision framework, real examples. Pick the right platform.",
    url: "https://www.mayankdigitallabs.in/blog/wordpress-vs-shopify-vs-custom-code-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "WordPress vs Shopify vs Custom Code comparison for Indian businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress vs Shopify vs Custom Code 2026: India Pricing Guide",
    description:
      "WordPress, Shopify, custom code compared for Indian businesses. INR + USD costs, B2B vs B2C, hidden fees, decision framework, real examples. Pick the right platform.",
    images: [
      "https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function WordpressVsShopifyVsCustomCodeIndia2026Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "wordpress-vs-shopify-vs-custom-code-india-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

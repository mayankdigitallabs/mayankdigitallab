import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Shopify Developer Faridabad 2026",
  description: "Shopify developer in Faridabad: what they build, how much they charge, and how to launch your successful online store fast and smart in 2026. Full guide.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/shopify-developer-faridabad-2026",
  },
  openGraph: {
    title: "Shopify Developer in Faridabad 2026 - Launch Your Store Fast",
    description: "Shopify developer in Faridabad: what they build, how much they charge, and how to launch your successful online store fast and smart in 2026. Full guide.",
    url: "https://www.mayankdigitallabs.in/blog/shopify-developer-faridabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/38441990/pexels-photo-38441990.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Shopify developer Faridabad - online store product page on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Developer Faridabad 2026 - Launch Your Store Fast",
    description: "Shopify developer in Faridabad: what they build, how much they charge, and how to launch your successful online store fast and smart in 2026. Full guide.",
    images: ["https://images.pexels.com/photos/38441990/pexels-photo-38441990.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function ShopifyDeveloperFaridabadPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "shopify-developer-faridabad-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

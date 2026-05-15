import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Shopify Developer in Faridabad 2026 | Mayank Digital Labs",
  description: "Looking for a Shopify developer in Faridabad? Learn what they build, how much they charge, and how to launch your online store fast in 2026 — full guide.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/shopify-developer-faridabad-2026",
  },
  openGraph: {
    title: "Shopify Developer in Faridabad 2026 — Launch Your Store Fast",
    description: "Find the best Shopify developer in Faridabad. Costs, timelines, and tips to launch your online store successfully in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/shopify-developer-faridabad-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Shopify developer Faridabad — online store product page on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Developer Faridabad 2026 — Launch Your Store Fast",
    description: "Find the best Shopify developer in Faridabad. Costs and tips for 2026.",
    images: ["https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function ShopifyDeveloperFaridabadPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "shopify-developer-faridabad-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Mandi Price Predictor Farmers",
  description: "AI mandi price predictors help Indian farmers decide the best time to sell crops, using market data, weather, and demand forecasts to maximize earnings.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-mandi-price-predictor-farmers-2026" },
  openGraph: {
    title: "AI Mandi Price Predictor: Helping Farmers Decide When to Sell",
    description: "AI mandi price predictors help Indian farmers decide the best time to sell crops, using market data, weather, and demand forecasts to maximize earnings.",
    url: "https://www.mayankdigitallabs.in/blog/ai-mandi-price-predictor-farmers-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1300357/pexels-photo-1300357.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI mandi price predictor India farmers selling crops" }],
  },
  twitter: { card: "summary_large_image", title: "AI Mandi Price Predictor: Helping Farmers Decide When to Sell", description: "AI gives Indian farmers the same market intelligence that large traders have always had, predicting mandi prices 7-21 days ahead.", images: ["https://images.pexels.com/photos/1300357/pexels-photo-1300357.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-mandi-price-predictor-farmers-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

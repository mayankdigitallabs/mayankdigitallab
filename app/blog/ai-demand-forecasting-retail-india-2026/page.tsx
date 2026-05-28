import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Demand Forecasting Retail India",
  description: "AI demand forecasting helps Reliance Retail and Flipkart predict stock needs weeks ahead, preventing stockouts and reducing overstock by up to 30% in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-demand-forecasting-retail-india-2026" },
  openGraph: {
    title: "AI Demand Forecasting: How Reliance Retail Never Runs Out of Stock",
    description: "AI demand forecasting helps Reliance Retail and Flipkart predict stock needs weeks ahead, preventing stockouts and reducing overstock by up to 30% in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-demand-forecasting-retail-india-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3735171/pexels-photo-3735171.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI demand forecasting retail India inventory management" }],
  },
  twitter: { card: "summary_large_image", title: "AI Demand Forecasting: How Reliance Retail Never Runs Out of Stock", description: "AI predicts SKU-level demand for every store weeks ahead. How Reliance, BigBasket, and Flipkart use AI to prevent stockouts.", images: ["https://images.pexels.com/photos/3735171/pexels-photo-3735171.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-demand-forecasting-retail-india-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

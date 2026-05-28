import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Dynamic Pricing Retail Guide",
  description: "AI dynamic pricing changes product prices hourly based on demand and competition. Learn how retailers use it, when it works against you, and how to respond.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-dynamic-pricing-retail-2026" },
  openGraph: {
    title: "AI Dynamic Pricing: Why the Same Product Costs Different Prices Every Hour",
    description: "AI dynamic pricing changes product prices hourly based on demand and competition. Learn how retailers use it, when it works against you, and how to respond.",
    url: "https://www.mayankdigitallabs.in/blog/ai-dynamic-pricing-retail-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI dynamic pricing retail products" }],
  },
  twitter: { card: "summary_large_image", title: "AI Dynamic Pricing: Why the Same Product Costs Different Prices Every Hour", description: "Amazon changes prices 2.5 million times daily. How AI dynamic pricing works and how Indian shoppers can beat it.", images: ["https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-dynamic-pricing-retail-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Warehouse Robots: India Logistics",
  description: "AI warehouse robots automate picking, sorting, and inventory management. How Amazon India, Flipkart, and logistics firms cut delivery costs with automation.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-warehouse-robots-logistics-2026" },
  openGraph: {
    title: "AI Warehouse Robots: Amazon-Style Automation India",
    description: "AI warehouse robots automate picking, sorting, and inventory management. How Amazon India, Flipkart, and logistics firms cut delivery costs with automation.",
    url: "https://www.mayankdigitallabs.in/blog/ai-warehouse-robots-logistics-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/236722/pexels-photo-236722.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI warehouse robots Indian logistics fulfillment center" }],
  },
  twitter: { card: "summary_large_image", title: "AI Warehouse Robots: Amazon-Style Automation India", description: "Amazon India has 23+ robot-powered fulfillment centers. How AI warehouse robots are enabling same-day delivery across 500 Indian cities.", images: ["https://images.pexels.com/photos/236722/pexels-photo-236722.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-warehouse-robots-logistics-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

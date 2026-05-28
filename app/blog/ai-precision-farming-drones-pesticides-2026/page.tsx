import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Precision Farming Drones Guide",
  description: "AI precision farming drones identify crop stress zones and spray pesticides only where needed, reducing chemical use by 30-40% and cutting costs for farmers.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-precision-farming-drones-pesticides-2026" },
  openGraph: {
    title: "AI Precision Farming Drones: Spraying Pesticides Only Where Needed",
    description: "AI precision farming drones identify crop stress zones and spray pesticides only where needed, reducing chemical use by 30-40% and cutting costs for farmers.",
    url: "https://www.mayankdigitallabs.in/blog/ai-precision-farming-drones-pesticides-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2132126/pexels-photo-2132126.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI precision farming drone spraying over crop field" }],
  },
  twitter: { card: "summary_large_image", title: "AI Precision Farming Drones: Spraying Pesticides Only Where Needed", description: "AI drones map crop health and spray only problem zones, cutting pesticide use 30-40% and saving Indian farmers thousands per season.", images: ["https://images.pexels.com/photos/2132126/pexels-photo-2132126.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-precision-farming-drones-pesticides-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

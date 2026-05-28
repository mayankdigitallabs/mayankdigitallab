import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Irrigation Management Smart Farms",
  description: "AI irrigation systems monitor soil moisture and weather to tell smart pumps exactly when crops need water, reducing usage by up to 40% on Indian farms.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-irrigation-management-smart-farming-2026" },
  openGraph: {
    title: "AI Irrigation Management: Smart Pumps That Know When Crops Are Thirsty",
    description: "AI irrigation systems monitor soil moisture and weather to tell smart pumps exactly when crops need water, reducing usage by up to 40% on Indian farms.",
    url: "https://www.mayankdigitallabs.in/blog/ai-irrigation-management-smart-farming-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1084542/pexels-photo-1084542.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI smart irrigation drip system in farm" }],
  },
  twitter: { card: "summary_large_image", title: "AI Irrigation Management: Smart Pumps That Know When Crops Are Thirsty", description: "AI monitors soil moisture and weather to irrigate crops only when needed, saving 40% water on Indian farms.", images: ["https://images.pexels.com/photos/1084542/pexels-photo-1084542.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-irrigation-management-smart-farming-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

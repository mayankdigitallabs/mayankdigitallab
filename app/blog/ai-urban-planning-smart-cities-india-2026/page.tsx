import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Urban Planning Smart Cities India",
  description: "AI urban planning algorithms design India's smart cities by optimising traffic, utilities, and housing. How Delhi, Noida, and Gurugram use AI for city management.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-urban-planning-smart-cities-india-2026" },
  openGraph: {
    title: "AI Urban Planning: How Smart Cities Are Built",
    description: "AI urban planning algorithms design India's smart cities by optimising traffic, utilities, and housing. How Delhi, Noida, and Gurugram use AI for city management.",
    url: "https://www.mayankdigitallabs.in/blog/ai-urban-planning-smart-cities-india-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/374074/pexels-photo-374074.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI urban planning smart cities India" }],
  },
  twitter: { card: "summary_large_image", title: "AI Urban Planning: How Smart Cities Are Built", description: "AI urban planning algorithms design India's smart cities by optimising traffic, utilities, and housing. How Delhi, Noida, and Gurugram use AI for city management.", images: ["https://images.pexels.com/photos/374074/pexels-photo-374074.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-urban-planning-smart-cities-india-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

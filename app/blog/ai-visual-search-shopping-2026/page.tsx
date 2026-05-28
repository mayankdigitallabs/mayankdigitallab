import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Visual Search Shopping Guide",
  description: "AI visual search lets shoppers photograph anything and find identical or similar products instantly. See how Myntra, Amazon, and Flipkart use image search.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-visual-search-shopping-2026" },
  openGraph: {
    title: "AI Visual Search: Shopping by Taking a Photo of Anything",
    description: "AI visual search lets shoppers photograph anything and find identical or similar products instantly. See how Myntra, Amazon, and Flipkart use image search.",
    url: "https://www.mayankdigitallabs.in/blog/ai-visual-search-shopping-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1305269/pexels-photo-1305269.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI visual search shopping by photo" }],
  },
  twitter: { card: "summary_large_image", title: "AI Visual Search: Shopping by Taking a Photo of Anything", description: "Photograph any product and find it instantly. How Myntra, Amazon, and Flipkart use AI visual search in India.", images: ["https://images.pexels.com/photos/1305269/pexels-photo-1305269.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-visual-search-shopping-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

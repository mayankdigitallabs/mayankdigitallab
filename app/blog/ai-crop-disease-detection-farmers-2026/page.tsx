import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Crop Disease Detection Farmers",
  description: "AI lets farmers photograph leaves for instant crop disease diagnosis. Discover how AI apps are helping Indian farmers detect diseases early and save harvests.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-crop-disease-detection-farmers-2026" },
  openGraph: {
    title: "AI Crop Disease Detection: Farmers Photographing Leaves for Instant Diagnosis",
    description: "AI lets farmers photograph leaves for instant crop disease diagnosis. Discover how AI apps are helping Indian farmers detect diseases early and save harvests.",
    url: "https://www.mayankdigitallabs.in/blog/ai-crop-disease-detection-farmers-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Farmer photographing diseased crop leaf with AI app" }],
  },
  twitter: { card: "summary_large_image", title: "AI Crop Disease Detection: Farmers Photographing Leaves for Instant Diagnosis", description: "AI lets farmers photograph leaves for instant crop disease diagnosis, saving harvests across India.", images: ["https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-crop-disease-detection-farmers-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

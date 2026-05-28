import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Border Surveillance India Guide",
  description: "India's smart border fence uses AI cameras and sensors to monitor thousands of kilometres 24/7. Explore how AI border surveillance technology works in 2026.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-border-surveillance-india-smart-fence-2026" },
  openGraph: {
    title: "AI Border Surveillance: India's Smart Fence with Algorithm Eyes",
    description: "India's smart border fence uses AI cameras and sensors to monitor thousands of kilometres 24/7. Explore how AI border surveillance technology works in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-border-surveillance-india-smart-fence-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3779760/pexels-photo-3779760.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI border surveillance smart fence India" }],
  },
  twitter: { card: "summary_large_image", title: "AI Border Surveillance: India's Smart Fence with Algorithm Eyes", description: "India's smart border fence uses AI cameras and sensors to monitor thousands of kilometres continuously. How does it work?", images: ["https://images.pexels.com/photos/3779760/pexels-photo-3779760.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-border-surveillance-india-smart-fence-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

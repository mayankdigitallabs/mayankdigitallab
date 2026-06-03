import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Nutrition Coach Camera 2026",
  description: "AI nutrition apps now read your meal from a photo and count calories instantly. See which apps work best in 2026, including Indian food tracking options.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-nutrition-coach-food-camera-2026",
  },
  openGraph: {
    title: "AI Nutrition Coach Camera 2026: Scan Your Plate",
    description: "AI nutrition apps now read your meal from a photo and count calories instantly. See which apps work best in 2026, including Indian food tracking options.",
    url: "https://www.mayankdigitallabs.in/blog/ai-nutrition-coach-food-camera-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "AI nutrition coach 2026 - person scanning food plate with smartphone camera",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Nutrition Coach Camera 2026: Scan Your Plate",
    description: "AI nutrition apps now read your meal from a photo and count calories instantly. See which apps work best in 2026, including Indian food tracking options.",
    images: ["https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogAiNutritionCoachPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-nutrition-coach-food-camera-2026.html"), "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

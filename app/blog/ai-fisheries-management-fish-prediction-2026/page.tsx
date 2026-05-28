import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Fisheries Management Guide",
  description: "AI predicts fish locations using ocean temperature, weather, and historical data, helping Indian fishermen boost their catch while protecting marine ecosystems.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-fisheries-management-fish-prediction-2026" },
  openGraph: {
    title: "AI Fisheries Management: Predicting Where Fish Will Be Tomorrow",
    description: "AI predicts fish locations using ocean temperature, weather, and historical data, helping Indian fishermen boost their catch while protecting marine ecosystems.",
    url: "https://www.mayankdigitallabs.in/blog/ai-fisheries-management-fish-prediction-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1482528/pexels-photo-1482528.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI fisheries management prediction for Indian fishermen" }],
  },
  twitter: { card: "summary_large_image", title: "AI Fisheries Management: Predicting Where Fish Will Be Tomorrow", description: "AI uses ocean satellite data to predict fish locations, cutting fuel costs 20-40% for Indian fishermen while protecting marine ecosystems.", images: ["https://images.pexels.com/photos/1482528/pexels-photo-1482528.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-fisheries-management-fish-prediction-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

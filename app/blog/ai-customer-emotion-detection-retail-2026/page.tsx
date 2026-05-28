import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Customer Emotion Detection Retail",
  description: "AI emotion detection in retail stores reads shopper feelings from facial expressions and behavior to improve sales. Learn how it works and the ethics debate.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-customer-emotion-detection-retail-2026" },
  openGraph: {
    title: "AI Customer Emotion Detection: Retail Stores Reading Shopper Feelings",
    description: "AI emotion detection in retail stores reads shopper feelings from facial expressions and behavior to improve sales. Learn how it works and the ethics debate.",
    url: "https://www.mayankdigitallabs.in/blog/ai-customer-emotion-detection-retail-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI customer emotion detection in retail store" }],
  },
  twitter: { card: "summary_large_image", title: "AI Customer Emotion Detection: Retail Stores Reading Shopper Feelings", description: "Retail AI reads facial expressions and movement to understand shopper emotions. How it works and the serious ethics concerns.", images: ["https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-customer-emotion-detection-retail-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

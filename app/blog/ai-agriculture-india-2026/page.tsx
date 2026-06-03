import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI in Indian Agriculture 2026",
  description: "AI is transforming Indian farming via WhatsApp bots in Hindi, Tamil & Telugu. Crop disease alerts, MSP prices, weather forecasts - all on a basic smartphone.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-agriculture-india-2026" },
  openGraph: {
    title: "AI in Indian Agriculture: WhatsApp Bots 2026",
    description: "AI is transforming Indian farming via WhatsApp bots in Hindi, Tamil & Telugu. Crop disease alerts, MSP prices, weather forecasts - all on a basic smartphone.",
    url: "https://www.mayankdigitallabs.in/blog/ai-agriculture-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Indian farmer using AI on smartphone for crop management 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI in Indian Agriculture: WhatsApp Bots 2026",
    description: "AI is transforming Indian farming via WhatsApp bots in Hindi, Tamil & Telugu. Crop disease alerts, MSP prices, weather forecasts - all on a basic smartphone.",
    images: ["https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-agriculture-india-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

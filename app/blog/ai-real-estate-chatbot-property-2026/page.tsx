import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Real Estate Chatbot India 2026",
  description: "AI real estate chatbots answer buyer questions 24/7, qualify leads instantly, and book site visits without a broker. See how India's property market is changing.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-real-estate-chatbot-property-2026" },
  openGraph: {
    title: "AI Real Estate Chatbot: Replacing Brokers 24/7",
    description: "AI real estate chatbots answer buyer questions 24/7, qualify leads instantly, and book site visits without a broker. See how India's property market is changing.",
    url: "https://www.mayankdigitallabs.in/blog/ai-real-estate-chatbot-property-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI real estate chatbot India property market" }],
  },
  twitter: { card: "summary_large_image", title: "AI Real Estate Chatbot: Replacing Brokers 24/7", description: "AI chatbots qualify property buyers and book site visits automatically. How NoBroker, MagicBricks, and Indian developers use AI to sell faster.", images: ["https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-real-estate-chatbot-property-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

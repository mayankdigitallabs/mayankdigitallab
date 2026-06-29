import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Automate WhatsApp Marketing With AI",
  description:
    "Automate WhatsApp marketing with AI in 2026: chatbot setup, broadcast, lead nurture, Cloud API, costs. A practical guide for Indian SMBs to start in a week.",
  keywords: [
    "automate whatsapp marketing",
    "whatsapp ai chatbot",
    "whatsapp business api",
    "whatsapp marketing automation india",
    "whatsapp ai broadcast",
  ],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/automate-whatsapp-marketing-ai" },
  openGraph: {
    title: "How to Automate WhatsApp Marketing With AI",
    description: "Automate WhatsApp marketing with AI in 2026: chatbot setup, broadcast, lead nurture, Cloud API, costs. A practical guide for Indian SMBs to start in a week.",
    url: "https://www.mayankdigitallabs.in/blog/automate-whatsapp-marketing-ai",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/20716657/pexels-photo-20716657.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "WhatsApp logo on smartphone, automate WhatsApp marketing with AI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Automate WhatsApp Marketing With AI 2026",
    description: "Automate WhatsApp marketing with AI in 2026: chatbot setup, broadcast, lead nurture, Cloud API, costs. A practical guide for Indian SMBs to start in a week.",
    images: ["https://images.pexels.com/photos/20716657/pexels-photo-20716657.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "automate-whatsapp-marketing-ai.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

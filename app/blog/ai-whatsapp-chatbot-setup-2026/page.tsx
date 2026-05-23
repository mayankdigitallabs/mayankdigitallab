import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI WhatsApp Chatbot Setup Guide 2026: 4 Steps",
  description:
    "AI WhatsApp chatbot setup guide 2026 — how to build a smart WhatsApp bot in 4 steps, top 5 platforms with USD pricing, and real-world business use cases.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-whatsapp-chatbot-setup-2026",
  },
  openGraph: {
    title: "AI WhatsApp Chatbot Setup Guide 2026: 4 Steps",
    description:
      "AI WhatsApp chatbot setup guide 2026 — how to build a smart WhatsApp bot in 4 steps, top 5 platforms with USD pricing, and real-world business use cases.",
    url: "https://www.mayankdigitallabs.in/blog/ai-whatsapp-chatbot-setup-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/4498152/pexels-photo-4498152.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "ai whatsapp chatbot setup — smartphone screen showing AI chatbot conversation on WhatsApp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI WhatsApp Chatbot Setup Guide 2026: 4 Steps",
    description:
      "Step-by-step AI WhatsApp chatbot setup for business — top 5 platforms, USD pricing, and key use cases.",
    images: [
      "https://images.pexels.com/photos/4498152/pexels-photo-4498152.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiWhatsappChatbotSetupPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-whatsapp-chatbot-setup-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

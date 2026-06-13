import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "WhatsApp AI Chatbot India 2026",
  description:
    "Want a WhatsApp AI chatbot for your Indian business? Complete guide on how it works, what it costs, setup steps, and how to automate lead follow-ups 24/7.",
  keywords: [
    "whatsapp ai chatbot india",
    "whatsapp chatbot business india",
    "whatsapp automation india",
    "ai chatbot whatsapp india 2026",
    "whatsapp bot for business india",
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/whatsapp-ai-chatbot-india-guide",
  },
  openGraph: {
    title: "WhatsApp AI Chatbot for Business in India: Setup, Cost & Benefits 2026",
    description:
      "Want a WhatsApp AI chatbot for your Indian business? Complete guide on how it works, what it costs, setup steps, and how to automate lead follow-ups 24/7.",
    url: "https://www.mayankdigitallabs.in/blog/whatsapp-ai-chatbot-india-guide",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/4132538/pexels-photo-4132538.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "WhatsApp AI chatbot India: hand holding smartphone displaying the WhatsApp app screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhatsApp AI Chatbot Business India 2026: Setup, Cost & Benefits",
    description:
      "How a WhatsApp AI chatbot works for Indian businesses in 2026: costs, best platforms (AiSensy, Interakt, WATI), setup steps, and Hindi support.",
    images: [
      "https://images.pexels.com/photos/4132538/pexels-photo-4132538.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function WhatsappAiChatbotIndiaGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "whatsapp-ai-chatbot-india-guide.html"),
    "utf8",
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

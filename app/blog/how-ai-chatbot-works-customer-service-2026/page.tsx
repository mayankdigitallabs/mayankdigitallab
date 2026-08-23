import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How AI Chatbots Work for Business 2026",
  description:
    "Learn how AI chatbots work for customer service in 2026. Simple explanation of chatbots: how they answer questions, handle complaints, and save money 24/7.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/how-ai-chatbot-works-customer-service-2026",
  },
  openGraph: {
    title: "How AI Chatbots Work for Customer Service (2026)",
    description: "Learn how AI chatbots work for customer service in 2026. Simple explanation of chatbots: how they answer questions, handle complaints, and save money 24/7.",
    url: "https://www.mayankdigitallabs.in/blog/how-ai-chatbot-works-customer-service-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/7709255/pexels-photo-7709255.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "how AI chatbot works for customer service 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How Does an AI Chatbot Work for Customer Service? (2026)",
    description:
      "Learn how AI chatbots work for customer service in 2026. Simple explanation of chatbots: how they answer questions, handle complaints, and save money 24/7.",
    images: [
      "https://images.pexels.com/photos/7709255/pexels-photo-7709255.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function Page() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "how-ai-chatbot-works-customer-service-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

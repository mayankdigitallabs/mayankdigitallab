import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Chatbot CRM Automation Guide 2026",
  description: "Connect your AI chatbot to Zoho, HubSpot, or Salesforce. How Indian businesses automate lead follow-up and double their sales conversion with CRM automation.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-chatbot-crm-automation-2026" },
  openGraph: {
    title: "AI Chatbot + CRM Automation: Complete Guide",
    description: "Connect your AI chatbot to Zoho, HubSpot, or Salesforce. How Indian businesses automate lead follow-up and double their sales conversion with CRM automation.",
    url: "https://www.mayankdigitallabs.in/blog/ai-chatbot-crm-automation-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI chatbot CRM automation sales pipeline India" }],
  },
  twitter: { card: "summary_large_image", title: "AI Chatbot + CRM Automation: Complete Guide", description: "Stop losing leads to slow follow-up. How AI chatbot CRM automation gives every lead an instant response and automatic follow-up sequence.", images: ["https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-chatbot-crm-automation-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

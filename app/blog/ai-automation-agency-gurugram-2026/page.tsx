import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Automation Agency Gurugram 2026",
  description:
    "AI automation agency in Gurugram for n8n, WhatsApp bots, ChatGPT, and AI agents. Automate lead follow-up, CRM, and workflows. Save 10+ hours weekly in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-automation-agency-gurugram-2026",
  },
  openGraph: {
    title: "AI Automation Agency Gurugram 2026 - n8n & WhatsApp Bots",
    description:
      "AI automation agency in Gurugram for n8n, WhatsApp bots, ChatGPT, and AI agents. Automate lead follow-up, CRM, and workflows. Save 10+ hours weekly in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-automation-agency-gurugram-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184343/pexels-photo-3184343.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "AI automation agency Gurugram - n8n workflows WhatsApp bots and AI agents for business",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation Agency Gurugram 2026 - n8n & WhatsApp Bots",
    description:
      "AI automation agency in Gurugram for n8n, WhatsApp bots, and AI agents. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184343/pexels-photo-3184343.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiAutomationGurugramPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "ai-automation-agency-gurugram-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

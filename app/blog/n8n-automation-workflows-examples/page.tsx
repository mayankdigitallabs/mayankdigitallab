import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "n8n Automation Workflows Examples",
  description:
    "Real n8n automation workflows for Indian SMBs in 2026: lead routing, CRM sync, WhatsApp, invoicing, ChatGPT. Practical examples you can copy and ship today.",
  keywords: [
    "n8n automation workflows",
    "n8n examples",
    "n8n templates",
    "n8n india",
    "n8n vs zapier",
  ],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/n8n-automation-workflows-examples" },
  openGraph: {
    title: "n8n Automation Workflows: Practical Examples for 2026",
    description: "Real n8n automation workflows for Indian SMBs in 2026: lead routing, CRM sync, WhatsApp, invoicing, ChatGPT. Practical examples you can copy and ship today.",
    url: "https://www.mayankdigitallabs.in/blog/n8n-automation-workflows-examples",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3582392/pexels-photo-3582392.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Modern control panel representing n8n automation workflow" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "n8n Automation Workflow Examples 2026",
    description: "Real n8n automation workflows for Indian SMBs in 2026: lead routing, CRM sync, WhatsApp, invoicing, ChatGPT. Practical examples you can copy and ship today.",
    images: ["https://images.pexels.com/photos/3582392/pexels-photo-3582392.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "n8n-automation-workflows-examples.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

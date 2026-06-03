import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Automation SMB India 2026",
  description:
    "AI automation for small businesses in India 2026: WhatsApp bots, CRM sync, lead follow-up and invoice automation. 12 real use cases with costs and ROI breakdown.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/ai-automation-small-business-india-2026",
  },
  openGraph: {
    title: "AI Automation for Small Businesses in India 2026",
    description:
      "AI automation for small businesses in India 2026: WhatsApp bots, CRM sync, lead follow-up and invoice automation. 12 real use cases with costs and ROI breakdown.",
    url: "https://www.mayankdigitallabs.in/blog/ai-automation-small-business-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/8386429/pexels-photo-8386429.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "AI automation small business India - person setting up workflow automation on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation for Small Businesses in India 2026",
    description:
      "AI automation for small businesses in India 2026: WhatsApp bots, CRM sync, lead follow-up and invoice automation. 12 real use cases with costs and ROI breakdown.",
    images: [
      "https://images.pexels.com/photos/8386429/pexels-photo-8386429.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    creator: "@mayankdigitallabs",
  },
};

export default function AiAutomationSmallBusinessIndiaPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "ai-automation-small-business-india-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

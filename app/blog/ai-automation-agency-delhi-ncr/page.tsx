import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Automation Agency Delhi NCR",
  description:
    "Discover what an AI automation agency in Delhi NCR actually does, from lead qualification to CRM automation, and how it saves time and grows revenue in 2026.",
  keywords: [
    "ai automation agency delhi ncr",
    "ai automation company gurugram",
    "ai agency delhi",
    "artificial intelligence automation india",
    "ai business automation ncr",
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-automation-agency-delhi-ncr",
  },
  openGraph: {
    title: "AI Automation Agency in Delhi NCR: What & Why",
    description:
      "Discover what an AI automation agency in Delhi NCR actually does, from lead qualification to CRM automation, and how it saves time and grows revenue in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-automation-agency-delhi-ncr",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/8439069/pexels-photo-8439069.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "AI automation agency Delhi NCR: robot arm assisting a professional in a modern office workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation Agency in Delhi NCR: What & Why",
    description:
      "What an AI automation agency in Delhi NCR really does in 2026: WhatsApp + CRM workflows, GST automation, Hindi support, and what real projects cost.",
    images: [
      "https://images.pexels.com/photos/8439069/pexels-photo-8439069.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiAutomationAgencyDelhiNcrPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-automation-agency-delhi-ncr.html"),
    "utf8",
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

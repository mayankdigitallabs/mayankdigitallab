import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Agents for Small Biz India 2026",
  description:
    "Real AI agent use cases for Indian small businesses: cost from INR 49,999 setup, monthly INR 14,999. ROI math, 7 industry examples, DIY vs agency compared.",
  keywords: [
    "ai agents for business india",
    "ai automation for small business",
    "ai chatbot for lead generation india",
    "whatsapp automation for business",
    "ai agent cost india",
    "ai agent automation services india",
    "ai chatbot cost india",
    "ai crm automation india",
    "whatsapp business api setup cost",
    "lead qualification automation india",
    "ai sales agent india",
    "small business automation india"
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-agents-for-small-business-india-2026",
  },
  openGraph: {
    title: "AI Agents for Small Business India 2026: Real Use Cases & ROI",
    description:
      "Real AI agent use cases for Indian small businesses: cost from INR 49,999 setup, monthly INR 14,999. ROI math, 7 industry examples, DIY vs agency compared.",
    url: "https://www.mayankdigitallabs.in/blog/ai-agents-for-small-business-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/16027824/pexels-photo-16027824.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "AI agent automation for Indian small businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Agents for Small Business India 2026: Real Use Cases & ROI",
    description:
      "Real AI agent use cases for Indian small businesses: cost from INR 49,999 setup, monthly INR 14,999. ROI math, 7 industry examples, DIY vs agency compared.",
    images: [
      "https://images.pexels.com/photos/16027824/pexels-photo-16027824.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AiAgentsSmallBusinessIndia2026Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-agents-for-small-business-india-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

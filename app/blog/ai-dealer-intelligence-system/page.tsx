import type { Metadata } from "next";
import Script from "next/script";
import fs from "node:fs";
import path from "node:path";
import { faqSchemas } from "@/lib/faq-schemas";

export const metadata: Metadata = {
  title: "How to Build an AI-Powered Dealer Intelligence System That Scales | Mayank Digital Lab",
  description: "A complete technical guide to building an AI dealer scoring, WhatsApp automation, and Google Sheets pipeline for global B2B manufacturers.",
  keywords: ["AI dealer intelligence", "B2B sales automation", "WhatsApp automation", "Google Apps Script", "lead scoring"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-dealer-intelligence-system" },
  openGraph: {
    title: "How to Build an AI-Powered Dealer Intelligence System That Scales Globally",
    description: "A complete technical guide to building an AI dealer scoring, WhatsApp automation, and Google Sheets pipeline for global B2B manufacturers.",
    url: "https://www.mayankdigitallabs.in/blog/ai-dealer-intelligence-system",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI dealer intelligence system: business team building automation pipeline" }],
  },
  twitter: { card: "summary_large_image", title: "How to Build an AI-Powered Dealer Intelligence System", description: "Complete guide: AI dealer scoring, WhatsApp automation, and Google Sheets pipeline for B2B manufacturers.", images: ["https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-dealer-intelligence-system.html"), "utf8");
  const faq = faqSchemas["ai-dealer-intelligence-system"];
  return (
    <>
      {faq && <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}

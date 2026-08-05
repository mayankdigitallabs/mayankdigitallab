import type { Metadata } from "next";
import Script from "next/script";
import fs from "node:fs";
import path from "node:path";
import { faqSchemas } from "@/lib/faq-schemas";

export const metadata: Metadata = {
  title: "AI Dealer Intelligence System 2026",
  description: "Build an AI dealer intelligence system: dealer scoring, WhatsApp automation, Google Sheets pipeline for global B2B manufacturers. Complete guide 2026.",
  keywords: ["AI dealer intelligence", "B2B sales automation", "WhatsApp automation", "Google Apps Script", "lead scoring"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-dealer-intelligence-system" },
  openGraph: {
    title: "AI Dealer Intelligence System: B2B Guide 2026",
    description: "Build an AI dealer intelligence system: dealer scoring, WhatsApp automation, Google Sheets pipeline for global B2B manufacturers. Complete guide 2026.",
    url: "https://www.mayankdigitallabs.in/blog/ai-dealer-intelligence-system",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI dealer intelligence system: business team building automation pipeline" }],
  },
  twitter: { card: "summary_large_image", title: "AI Dealer Intelligence System: B2B Guide 2026", description: "Build an AI dealer intelligence system: dealer scoring, WhatsApp automation, Google Sheets pipeline for global B2B manufacturers. Complete guide 2026.", images: ["https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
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

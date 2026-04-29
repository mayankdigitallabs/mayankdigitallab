import type { Metadata } from "next";
import Script from "next/script";
import fs from "node:fs";
import path from "node:path";
import { faqSchemas } from "@/lib/faq-schemas";

export const metadata: Metadata = {
  title: "n8n vs Make vs Zapier: Ultimate Automation Tools Guide 2026 | Mayank Digital Lab",
  description: "The world's most complete guide to automation tools in 2026. Compare n8n, Make, Zapier, Pabbly Connect, ActivePieces, Pipedream & Power Automate. Pick the right one.",
  keywords: ["n8n", "Make.com", "Zapier", "Pabbly Connect", "workflow automation", "no-code tools"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/n8n-vs-make-vs-zapier-complete-guide-2026" },
  openGraph: {
    title: "n8n vs Make vs Zapier vs Pabbly vs Power Automate: Ultimate Guide 2026",
    description: "Complete comparison of automation tools in 2026: n8n, Make, Zapier, Pabbly Connect, ActivePieces, Pipedream & Power Automate — features, pricing, use cases.",
    url: "https://www.mayankdigitallabs.in/blog/n8n-vs-make-vs-zapier-complete-guide-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "n8n vs Make vs Zapier comparison 2026: sticky-note workflow automation board" }],
  },
  twitter: { card: "summary_large_image", title: "n8n vs Make vs Zapier: Complete Automation Tools Guide 2026", description: "Full comparison of n8n, Make, Zapier, Pabbly & more — features, pricing, and which one to choose in 2026.", images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "n8n-vs-make-vs-zapier-complete-guide-2026.html"), "utf8");
  const faq = faqSchemas["n8n-vs-make-vs-zapier-complete-guide-2026"];
  return (
    <>
      {faq && <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}

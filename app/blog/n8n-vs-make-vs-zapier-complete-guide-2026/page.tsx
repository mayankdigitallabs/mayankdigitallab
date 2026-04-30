import type { Metadata } from "next";
import Script from "next/script";
import fs from "node:fs";
import path from "node:path";
import { faqSchemas } from "@/lib/faq-schemas";

export const metadata: Metadata = {
  title: "n8n vs Zapier vs Make 2026: Which Saves More Time & Money?",
  description: "n8n vs Zapier vs Make compared in 2026 — pricing, speed & automation features. Find which tool saves you the most time and money. Free comparison guide.",
  keywords: ["n8n", "Make.com", "Zapier", "Pabbly Connect", "workflow automation", "no-code tools"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/n8n-vs-make-vs-zapier-complete-guide-2026" },
  openGraph: {
    title: "n8n vs Zapier vs Make 2026: Which Saves More Time & Money?",
    description: "Complete comparison of automation tools in 2026: n8n, Make, Zapier, Pabbly Connect, ActivePieces, Pipedream & Power Automate — features, pricing, use cases.",
    url: "https://www.mayankdigitallabs.in/blog/n8n-vs-make-vs-zapier-complete-guide-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "n8n vs Make vs Zapier comparison 2026: sticky-note workflow automation board" }],
  },
  twitter: { card: "summary_large_image", title: "n8n vs Zapier vs Make 2026: Which Saves More Time & Money?", description: "n8n vs Zapier vs Make compared in 2026 — pricing, speed & automation features. Find which tool saves you the most time and money. Free comparison guide.", images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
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

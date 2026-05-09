import type { Metadata } from "next";
import Script from "next/script";
import fs from "node:fs";
import path from "node:path";
import { faqSchemas } from "@/lib/faq-schemas";

export const metadata: Metadata = {
  title: "n8n vs Make vs Zapier 2026: Pricing, Speed & Best Use Cases",
  description: "n8n vs Make vs Zapier in 2026: compare pricing, speed, templates, and scalability to pick the best automation tool for your workflow and budget.",
  keywords: ["n8n", "Make.com", "Zapier", "Pabbly Connect", "workflow automation", "no-code tools"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/n8n-vs-make-vs-zapier-complete-guide-2026" },
  openGraph: {
    title: "n8n vs Make vs Zapier 2026: Pricing, Speed & Best Use Cases",
    description: "n8n vs Make vs Zapier in 2026: compare pricing, speed, templates, and scalability to pick the best automation tool for your workflow and budget.",
    url: "https://www.mayankdigitallabs.in/blog/n8n-vs-make-vs-zapier-complete-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "n8n vs Make vs Zapier comparison 2026: sticky-note workflow automation board" }],
  },
  twitter: { card: "summary_large_image", title: "n8n vs Make vs Zapier 2026: Pricing, Speed & Best Use Cases", description: "n8n vs Make vs Zapier in 2026: compare pricing, speed, templates, and scalability to pick the best automation tool for your workflow and budget.", images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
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

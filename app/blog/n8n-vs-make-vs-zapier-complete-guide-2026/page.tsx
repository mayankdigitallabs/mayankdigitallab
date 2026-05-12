import type { Metadata } from "next";
import Script from "next/script";
import fs from "node:fs";
import path from "node:path";
import { faqSchemas } from "@/lib/faq-schemas";

export const metadata: Metadata = {
  title: "n8n vs Zapier vs Make: Honest Comparison 2026 — Mayank Digital Labs",
  description: "n8n vs Zapier vs Make — 3 automation tools compared in 2026 on pricing, free tiers, and 7 real workflow examples. Find out which one saves you the most money.",
  keywords: ["n8n vs Zapier", "n8n vs Make", "n8n vs Make vs Zapier 2026", "best automation tool 2026", "Zapier alternatives", "Make.com pricing 2026", "workflow automation", "no-code automation"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/n8n-vs-make-vs-zapier-complete-guide-2026" },
  openGraph: {
    title: "n8n vs Zapier vs Make: 3 Tools Compared Honestly (2026)",
    description: "n8n vs Zapier vs Make — 3 automation tools compared in 2026 on pricing, free tiers, and 7 real workflow examples. Find out which one saves you the most money.",
    url: "https://www.mayankdigitallabs.in/blog/n8n-vs-make-vs-zapier-complete-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "n8n vs Zapier vs Make 2026 — sticky-note workflow automation board comparison" }],
  },
  twitter: { card: "summary_large_image", title: "n8n vs Zapier vs Make: 3 Tools Compared Honestly (2026)", description: "n8n vs Zapier vs Make — 3 automation tools compared in 2026 on pricing, free tiers, and 7 real workflow examples. Find out which one saves you the most money.", images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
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

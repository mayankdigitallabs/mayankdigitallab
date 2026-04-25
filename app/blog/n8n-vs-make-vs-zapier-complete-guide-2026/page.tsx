import type { Metadata } from "next";
import Script from "next/script";
import fs from "node:fs";
import path from "node:path";
import { faqSchemas } from "@/lib/faq-schemas";

// TODO: Update title, description, and img ID for this specific blog
export const metadata: Metadata = {
  title: "Blog Title Here — Mayank Digital Lab",
  description: "150-160 char description with primary keyword.",
  alternates: { canonical: "https://mayankdigitallabs.in/blog/n8n-vs-make-vs-zapier-complete-guide-2026" },
  openGraph: {
    title: "Blog Title Here",
    description: "150-160 char description.",
    url: "https://mayankdigitallabs.in/blog/n8n-vs-make-vs-zapier-complete-guide-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/PHOTO_ID/pexels-photo-PHOTO_ID.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Blog title" }],
  },
  twitter: { card: "summary_large_image", title: "Blog Title Here", description: "Description here.", images: ["https://images.pexels.com/photos/PHOTO_ID/pexels-photo-PHOTO_ID.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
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

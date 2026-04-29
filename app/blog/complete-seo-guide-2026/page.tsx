import type { Metadata } from "next";
import Script from "next/script";
import fs from "node:fs";
import path from "node:path";
import { faqSchemas } from "@/lib/faq-schemas";

export const metadata: Metadata = {
  title: "Complete SEO Guide 2026: How to Rank #1 on Google (Step-by-Step) | Mayank Digital Lab",
  description: "Master SEO in 2026 with this complete step-by-step guide covering keyword research, on-page, technical, and off-page SEO strategies that actually rank.",
  keywords: ["SEO guide 2026", "how to rank #1 on Google", "technical SEO", "on-page SEO", "off-page SEO"],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/complete-seo-guide-2026" },
  openGraph: {
    title: "Complete SEO Guide 2026: How to Rank #1 on Google (Step-by-Step)",
    description: "Master SEO in 2026 with this complete step-by-step guide covering keyword research, on-page, technical, and off-page SEO strategies.",
    url: "https://www.mayankdigitallabs.in/blog/complete-seo-guide-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Complete SEO guide 2026: analytics dashboard showing ranking data" }],
  },
  twitter: { card: "summary_large_image", title: "Complete SEO Guide 2026: How to Rank #1 on Google", description: "Step-by-step SEO guide: keyword research, on-page, technical, and off-page SEO strategies that rank fast in 2026.", images: ["https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "complete-seo-guide-2026.html"), "utf8");
  const faq = faqSchemas["complete-seo-guide-2026"];
  return (
    <>
      {faq && <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}

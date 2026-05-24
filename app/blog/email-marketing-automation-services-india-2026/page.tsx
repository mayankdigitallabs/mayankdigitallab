import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Email Marketing Automation India 2026",
  description: "Email marketing automation services in India for 2026: lifecycle flows, tools, pricing, and proven best practices to improve lead nurturing and sales.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/email-marketing-automation-services-india-2026" },
  openGraph: {
    title: "Email Marketing Automation Services in India: Complete Guide 2026",
    description: "Email marketing automation services in India for 2026: lifecycle flows, tools, pricing, and proven best practices to improve lead nurturing and sales.",
    url: "https://www.mayankdigitallabs.in/blog/email-marketing-automation-services-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Email Marketing Automation Services in India: Complete Guide 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Email Marketing Automation Services in India: Complete Guide 2026",
    description: "Email marketing automation services in India for 2026: lifecycle flows, tools, pricing, and proven best practices to improve lead nurturing and sales.",
    images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "email-marketing-automation-services-india-2026.html"), "utf8");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.mayankdigitallabs.in/blog/email-marketing-automation-services-india-2026#article",
        "headline": "Email Marketing Automation Services in India: Complete Guide 2026",
        "description": "Email marketing automation services in India for 2026: lifecycle flows, tools, pricing, and proven best practices to improve lead nurturing and sales.",
        "image": { "@type": "ImageObject", "url": "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", "width": 1200, "height": 630 },
        "author": { "@type": "Organization", "name": "Mayank Digital Labs", "url": "https://www.mayankdigitallabs.in" },
        "publisher": { "@type": "Organization", "name": "Mayank Digital Labs", "logo": { "@type": "ImageObject", "url": "https://www.mayankdigitallabs.in/mayank-digital-labs-logo.svg" } },
        "datePublished": "2026-05-03T08:00:00+00:00",
        "dateModified": "2026-05-17T08:00:00+00:00",
        "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.mayankdigitallabs.in/blog/email-marketing-automation-services-india-2026" },
        "inLanguage": "en",
        "articleSection": "Digital Marketing",
        "keywords": ["email marketing automation India", "email marketing services India 2026", "email automation tools India", "lead nurturing India", "email marketing ROI"]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mayankdigitallabs.in/" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.mayankdigitallabs.in/blog" },
          { "@type": "ListItem", "position": 3, "name": "Email Marketing Automation Services India 2026", "item": "https://www.mayankdigitallabs.in/blog/email-marketing-automation-services-india-2026" }
        ]
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}

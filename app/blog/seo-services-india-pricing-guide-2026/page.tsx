import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "SEO Services in India 2026: Pricing, Deliverables, and Timelines",
  description: "SEO services in India pricing guide for 2026: monthly retainers, deliverables, timelines, and how to choose the right SEO agency for real ROI.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/seo-services-india-pricing-guide-2026" },
  openGraph: {
    title: "SEO Services in India 2026: Pricing, Deliverables, and Timelines",
    description: "SEO services in India pricing guide for 2026: monthly retainers, deliverables, timelines, and how to choose the right SEO agency for real ROI.",
    url: "https://www.mayankdigitallabs.in/blog/seo-services-india-pricing-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "SEO Services in India 2026: Pricing, Deliverables, and Timelines" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Services in India 2026: Pricing, Deliverables, and Timelines",
    description: "SEO services in India pricing guide for 2026: monthly retainers, deliverables, timelines, and how to choose the right SEO agency for real ROI.",
    images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "seo-services-india-pricing-guide-2026.html"), "utf8");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.mayankdigitallabs.in/blog/seo-services-india-pricing-guide-2026#article",
        "headline": "SEO Services in India 2026: Pricing, Deliverables, and Timelines",
        "description": "SEO services in India pricing guide for 2026: monthly retainers, deliverables, timelines, and how to choose the right SEO agency for real ROI.",
        "image": { "@type": "ImageObject", "url": "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", "width": 1200, "height": 630 },
        "author": { "@type": "Organization", "name": "Mayank Digital Labs", "url": "https://www.mayankdigitallabs.in" },
        "publisher": { "@type": "Organization", "name": "Mayank Digital Labs", "logo": { "@type": "ImageObject", "url": "https://www.mayankdigitallabs.in/mayank-digital-labs-logo.svg" } },
        "datePublished": "2026-05-03T08:00:00+00:00",
        "dateModified": "2026-05-17T08:00:00+00:00",
        "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.mayankdigitallabs.in/blog/seo-services-india-pricing-guide-2026" },
        "inLanguage": "en",
        "articleSection": "SEO",
        "keywords": ["SEO services India", "SEO pricing India 2026", "SEO agency cost India", "monthly SEO retainer", "SEO deliverables"]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mayankdigitallabs.in/" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.mayankdigitallabs.in/blog" },
          { "@type": "ListItem", "position": 3, "name": "SEO Services India Pricing 2026", "item": "https://www.mayankdigitallabs.in/blog/seo-services-india-pricing-guide-2026" }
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

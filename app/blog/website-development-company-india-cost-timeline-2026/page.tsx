import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Website Development Company in India: Cost and Timeline Guide 2026",
  description: "Website development company pricing in India for 2026: cost by website type, delivery timelines, and checklist to choose the right partner.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/website-development-company-india-cost-timeline-2026" },
  openGraph: {
    title: "Website Development Company in India: Cost and Timeline Guide 2026",
    description: "Website development company pricing in India for 2026: cost by website type, delivery timelines, and checklist to choose the right partner.",
    url: "https://www.mayankdigitallabs.in/blog/website-development-company-india-cost-timeline-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Website Development Company in India: Cost and Timeline Guide 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development Company in India: Cost and Timeline Guide 2026",
    description: "Website development company pricing in India for 2026: cost by website type, delivery timelines, and checklist to choose the right partner.",
    images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "website-development-company-india-cost-timeline-2026.html"), "utf8");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.mayankdigitallabs.in/blog/website-development-company-india-cost-timeline-2026#article",
        "headline": "Website Development Company in India: Cost and Timeline Guide 2026",
        "description": "Website development company pricing in India for 2026: cost by website type, delivery timelines, and checklist to choose the right partner.",
        "image": { "@type": "ImageObject", "url": "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", "width": 1200, "height": 630 },
        "author": { "@type": "Organization", "name": "Mayank Digital Labs", "url": "https://www.mayankdigitallabs.in" },
        "publisher": { "@type": "Organization", "name": "Mayank Digital Labs", "logo": { "@type": "ImageObject", "url": "https://www.mayankdigitallabs.in/mayank-digital-labs-logo.svg" } },
        "datePublished": "2026-05-03T08:00:00+00:00",
        "dateModified": "2026-05-17T08:00:00+00:00",
        "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.mayankdigitallabs.in/blog/website-development-company-india-cost-timeline-2026" },
        "inLanguage": "en",
        "articleSection": "Web Development",
        "keywords": ["website development company India", "website cost India 2026", "web development timeline India", "website development pricing India"]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mayankdigitallabs.in/" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.mayankdigitallabs.in/blog" },
          { "@type": "ListItem", "position": 3, "name": "Website Development Company India Cost 2026", "item": "https://www.mayankdigitallabs.in/blog/website-development-company-india-cost-timeline-2026" }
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

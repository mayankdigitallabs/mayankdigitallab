import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Automation Services for SMBs 2026",
  description: "AI automation services for small businesses in 2026: top workflows to automate first, expected ROI, real setup costs, and a clear implementation roadmap.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-automation-services-for-small-business-2026" },
  openGraph: {
    title: "AI Automation Services for Small Business: What to Automate First in 2026",
    description: "AI automation services for small businesses in 2026: top workflows to automate first, expected ROI, real setup costs, and a clear implementation roadmap.",
    url: "https://www.mayankdigitallabs.in/blog/ai-automation-services-for-small-business-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI Automation Services for Small Business: What to Automate First in 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation Services for Small Business: What to Automate First in 2026",
    description: "AI automation services for small businesses in 2026: top workflows to automate first, expected ROI, real setup costs, and a clear implementation roadmap.",
    images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-automation-services-for-small-business-2026.html"), "utf8");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.mayankdigitallabs.in/blog/ai-automation-services-for-small-business-2026#article",
        "headline": "AI Automation Services for Small Business: What to Automate First in 2026",
        "description": "AI automation services for small businesses in 2026: top workflows to automate first, expected ROI, real setup costs, and a clear implementation roadmap.",
        "image": { "@type": "ImageObject", "url": "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", "width": 1200, "height": 630 },
        "author": { "@type": "Organization", "name": "Mayank Digital Labs", "url": "https://www.mayankdigitallabs.in" },
        "publisher": { "@type": "Organization", "name": "Mayank Digital Labs", "logo": { "@type": "ImageObject", "url": "https://www.mayankdigitallabs.in/mayank-digital-labs-logo.svg" } },
        "datePublished": "2026-05-03T08:00:00+00:00",
        "dateModified": "2026-05-17T08:00:00+00:00",
        "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.mayankdigitallabs.in/blog/ai-automation-services-for-small-business-2026" },
        "inLanguage": "en",
        "articleSection": "AI & Automation",
        "keywords": ["AI automation services", "small business automation 2026", "automate small business workflows", "AI automation ROI", "business automation tools"]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mayankdigitallabs.in/" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.mayankdigitallabs.in/blog" },
          { "@type": "ListItem", "position": 3, "name": "AI Automation Services Small Business 2026", "item": "https://www.mayankdigitallabs.in/blog/ai-automation-services-for-small-business-2026" }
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

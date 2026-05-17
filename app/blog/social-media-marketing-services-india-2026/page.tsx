import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Social Media Marketing Services in India 2026: Packages and ROI Guide",
  description: "Social media marketing services in India explained for 2026: package types, platform strategy, ad budgets, and ROI benchmarks for growing brands.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/social-media-marketing-services-india-2026" },
  openGraph: {
    title: "Social Media Marketing Services in India 2026: Packages and ROI Guide",
    description: "Social media marketing services in India explained for 2026: package types, platform strategy, ad budgets, and ROI benchmarks for growing brands.",
    url: "https://www.mayankdigitallabs.in/blog/social-media-marketing-services-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Social Media Marketing Services in India 2026: Packages and ROI Guide" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Social Media Marketing Services in India 2026: Packages and ROI Guide",
    description: "Social media marketing services in India explained for 2026: package types, platform strategy, ad budgets, and ROI benchmarks for growing brands.",
    images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "social-media-marketing-services-india-2026.html"), "utf8");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.mayankdigitallabs.in/blog/social-media-marketing-services-india-2026#article",
        "headline": "Social Media Marketing Services in India 2026: Packages and ROI Guide",
        "description": "Social media marketing services in India explained for 2026: package types, platform strategy, ad budgets, and ROI benchmarks for growing brands.",
        "image": { "@type": "ImageObject", "url": "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", "width": 1200, "height": 630 },
        "author": { "@type": "Organization", "name": "Mayank Digital Labs", "url": "https://www.mayankdigitallabs.in" },
        "publisher": { "@type": "Organization", "name": "Mayank Digital Labs", "logo": { "@type": "ImageObject", "url": "https://www.mayankdigitallabs.in/mayank-digital-labs-logo.svg" } },
        "datePublished": "2026-05-03T08:00:00+00:00",
        "dateModified": "2026-05-17T08:00:00+00:00",
        "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.mayankdigitallabs.in/blog/social-media-marketing-services-india-2026" },
        "inLanguage": "en",
        "articleSection": "Digital Marketing",
        "keywords": ["social media marketing India", "social media services India 2026", "SMM packages India", "social media ROI India", "Instagram marketing India"]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mayankdigitallabs.in/" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.mayankdigitallabs.in/blog" },
          { "@type": "ListItem", "position": 3, "name": "Social Media Marketing Services India 2026", "item": "https://www.mayankdigitallabs.in/blog/social-media-marketing-services-india-2026" }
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

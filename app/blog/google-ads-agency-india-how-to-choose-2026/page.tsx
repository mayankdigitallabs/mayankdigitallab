import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How to Choose a Google Ads Agency in India (2026 Buyer Guide)",
  description: "Google Ads agency selection guide for India in 2026: red flags, pricing models, reporting standards, and questions to ask before signing.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/google-ads-agency-india-how-to-choose-2026" },
  openGraph: {
    title: "How to Choose a Google Ads Agency in India (2026 Buyer Guide)",
    description: "Google Ads agency selection guide for India in 2026: red flags, pricing models, reporting standards, and questions to ask before signing.",
    url: "https://www.mayankdigitallabs.in/blog/google-ads-agency-india-how-to-choose-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "How to Choose a Google Ads Agency in India (2026 Buyer Guide)" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Choose a Google Ads Agency in India (2026 Buyer Guide)",
    description: "Google Ads agency selection guide for India in 2026: red flags, pricing models, reporting standards, and questions to ask before signing.",
    images: ["https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "google-ads-agency-india-how-to-choose-2026.html"), "utf8");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.mayankdigitallabs.in/blog/google-ads-agency-india-how-to-choose-2026#article",
        "headline": "How to Choose a Google Ads Agency in India (2026 Buyer Guide)",
        "description": "Google Ads agency selection guide for India in 2026: red flags, pricing models, reporting standards, and questions to ask before signing.",
        "image": { "@type": "ImageObject", "url": "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200", "width": 1200, "height": 630 },
        "author": { "@type": "Organization", "name": "Mayank Digital Labs", "url": "https://www.mayankdigitallabs.in" },
        "publisher": { "@type": "Organization", "name": "Mayank Digital Labs", "logo": { "@type": "ImageObject", "url": "https://www.mayankdigitallabs.in/mayank-digital-labs-logo.svg" } },
        "datePublished": "2026-05-03T08:00:00+00:00",
        "dateModified": "2026-05-17T08:00:00+00:00",
        "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.mayankdigitallabs.in/blog/google-ads-agency-india-how-to-choose-2026" },
        "inLanguage": "en",
        "articleSection": "Digital Marketing",
        "keywords": ["Google Ads agency India", "choose Google Ads agency", "PPC agency India 2026", "Google Ads pricing India", "Google Ads management India"]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mayankdigitallabs.in/" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.mayankdigitallabs.in/blog" },
          { "@type": "ListItem", "position": 3, "name": "Choose Google Ads Agency India 2026", "item": "https://www.mayankdigitallabs.in/blog/google-ads-agency-india-how-to-choose-2026" }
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

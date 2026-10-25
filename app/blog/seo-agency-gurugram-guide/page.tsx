import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "SEO Agency in Gurgaon: How to Choose",
  description:
    "Looking for an SEO agency in Gurgaon (Gurugram)? Learn what real SEO includes, how long it takes, what it costs and how to spot a good agency in 2026.",
  keywords: [
    "seo agency gurugram",
    "seo company gurugram",
    "seo services gurugram",
    "best seo agency gurugram",
    "seo expert gurugram",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/seo-agency-gurugram-guide",
  },
  openGraph: {
    title: "SEO Agency in Gurgaon: How to Pick the Right One",
    description:
      "Looking for an SEO agency in Gurgaon (Gurugram)? Learn what real SEO includes, how long it takes, what it costs and how to spot a good agency in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/seo-agency-gurugram-guide",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/139387/pexels-photo-139387.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Laptop showing Google Analytics dashboard, SEO agency in Gurugram performance review",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Agency in Gurgaon 2026",
    description:
      "Looking for an SEO agency in Gurgaon (Gurugram)? Learn what real SEO includes, how long it takes, what it costs and how to spot a good agency in 2026.",
    images: [
      "https://images.pexels.com/photos/139387/pexels-photo-139387.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "seo-agency-gurugram-guide.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

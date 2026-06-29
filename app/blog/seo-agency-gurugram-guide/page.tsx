import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "SEO Agency in Gurugram",
  description:
    "Looking for an SEO agency in Gurugram? This guide covers what real SEO includes, how long it takes, costs, and what separates good agencies from bad ones.",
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
    title: "SEO Agency in Gurugram: How to Pick the Right One",
    description:
      "Looking for an SEO agency in Gurugram? This guide covers what real SEO includes, how long it takes, costs, and what separates good agencies from bad ones.",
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
    title: "SEO Agency in Gurugram 2026",
    description:
      "Looking for an SEO agency in Gurugram? This guide covers what real SEO includes, how long it takes, costs, and what separates good agencies from bad ones.",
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

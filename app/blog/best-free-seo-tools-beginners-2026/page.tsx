import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "7 Best Free SEO Tools Beginners 2026",
  description:
    "Discover the best free SEO tools for beginners in 2026. Simple tools to check rankings, fix your website, and get more Google traffic - no paid subscription needed.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/best-free-seo-tools-beginners-2026",
  },
  openGraph: {
    title:
      "7 Best Free SEO Tools for Beginners in 2026 (No Credit Card Needed)",
    description:
      "Discover the best free SEO tools for beginners in 2026. Simple tools to check rankings, fix your website, and get more Google traffic - no paid subscription needed.",
    url: "https://www.mayankdigitallabs.in/blog/best-free-seo-tools-beginners-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "best free SEO tools for beginners 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "7 Best Free SEO Tools for Beginners in 2026",
    description:
      "Best free SEO tools to rank on Google without paying anything. Beginner-friendly guide 2026.",
    images: [
      "https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "best-free-seo-tools-beginners-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

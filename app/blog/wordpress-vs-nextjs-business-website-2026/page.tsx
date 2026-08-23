import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "WordPress vs Next.js for Business 2026",
  description: "WordPress vs Next.js for business websites 2026: compare speed, SEO, cost, and ease of use to pick the best platform for your project. Honest guide here.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/wordpress-vs-nextjs-business-website-2026",
  },
  openGraph: {
    title: "WordPress vs Next.js for Business Websites 2026",
    description: "WordPress vs Next.js for business websites 2026: compare speed, SEO, cost, and ease of use to pick the best platform for your project. Honest guide here.",
    url: "https://www.mayankdigitallabs.in/blog/wordpress-vs-nextjs-business-website-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/37880001/pexels-photo-37880001.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "wordpress vs nextjs business website - developer comparing two web platforms on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress vs Next.js for Business Websites 2026",
    description: "WordPress vs Next.js for business websites 2026: compare speed, SEO, cost, and ease of use to pick the best platform for your project. Honest guide here.",
    images: ["https://images.pexels.com/photos/37880001/pexels-photo-37880001.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function WordpressVsNextjsPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "wordpress-vs-nextjs-business-website-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

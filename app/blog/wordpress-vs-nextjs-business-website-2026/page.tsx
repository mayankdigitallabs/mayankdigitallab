import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "WordPress vs Next.js: Which is Better for Business Website 2026? — Mayank Digital Labs",
  description: "WordPress vs Next.js compared for business websites in 2026. See speed, SEO, cost, ease of use, and which platform to choose based on your business size and goals.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/wordpress-vs-nextjs-business-website-2026",
  },
  openGraph: {
    title: "WordPress vs Next.js: Which is Better for Your Business Website in 2026?",
    description: "WordPress vs Next.js compared for business websites in 2026. See speed, SEO, cost, ease of use, and which platform to choose based on your business size and goals.",
    url: "https://www.mayankdigitallabs.in/blog/wordpress-vs-nextjs-business-website-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "wordpress vs nextjs business website — developer comparing two web platforms on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress vs Next.js: Which is Better for Business Website 2026?",
    description: "Speed, SEO, cost, and ease of use — full comparison to help you pick the right platform.",
    images: ["https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function WordpressVsNextjsPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "wordpress-vs-nextjs-business-website-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

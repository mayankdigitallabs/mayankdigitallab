import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Website vs Instagram Page: Which is Better for Business 2026?",
  description: "Website vs Instagram page — which is better for your business in 2026? Compare ownership, SEO, sales, and reach to make the right choice.",
  alternates: {
    canonical: "https://mayankdigitallab.vercel.app/blog/website-vs-instagram-page-business-2026",
  },
  openGraph: {
    title: "Website vs Instagram Page: Which is Better for Your Business in 2026?",
    description: "Website vs Instagram page — which is better for your business in 2026? Compare ownership, SEO, sales, and reach to make the right choice.",
    url: "https://mayankdigitallab.vercel.app/blog/website-vs-instagram-page-business-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "website vs instagram page for business 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website vs Instagram Page: Which is Better for Your Business in 2026?",
    description: "Website vs Instagram page — which is better for your business in 2026? Compare ownership, SEO, sales, and reach to make the right choice.",
    images: ["https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "website-vs-instagram-page-business-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

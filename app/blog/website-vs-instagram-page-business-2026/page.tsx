import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Website vs Instagram for Business 2026",
  description: "Website vs Instagram page for your business in 2026: compare ownership, SEO, sales, and reach. See which platform grows your business faster - choose wisely.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/website-vs-instagram-page-business-2026",
  },
  openGraph: {
    title: "Website vs Instagram: Which Is Better? (2026)",
    description: "Website vs Instagram page for your business in 2026: compare ownership, SEO, sales, and reach. See which platform grows your business faster - choose wisely.",
    url: "https://www.mayankdigitallabs.in/blog/website-vs-instagram-page-business-2026",
    siteName: "Mayank Digital Labs",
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
    title: "Website vs Instagram: Which Is Better? (2026)",
    description: "Website vs Instagram page for your business in 2026: compare ownership, SEO, sales, and reach. See which platform grows your business faster - choose wisely.",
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

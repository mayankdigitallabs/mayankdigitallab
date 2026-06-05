import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "n8n vs Zapier Small Business 2026",
  description: "n8n vs Zapier for small business: pricing, features, ease of use, and workflow limits compared in 2026. Find which automation tool saves you the most money.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/n8n-vs-zapier-small-business-2026",
  },
  openGraph: {
    title: "n8n vs Zapier for Small Business: Which is Better in 2026?",
    description: "n8n vs Zapier for small business: pricing, features, ease of use, and workflow limits compared in 2026. Find which automation tool saves you the most money.",
    url: "https://www.mayankdigitallabs.in/blog/n8n-vs-zapier-small-business-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3183132/pexels-photo-3183132.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "n8n vs Zapier for small business 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "n8n vs Zapier for Small Business 2026",
    description: "n8n vs Zapier for small business: pricing, features, ease of use, and workflow limits compared in 2026. Find which automation tool saves you the most money.",
    images: ["https://images.pexels.com/photos/3183132/pexels-photo-3183132.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function N8nVsZapierSmallBusinessPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "n8n-vs-zapier-small-business-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

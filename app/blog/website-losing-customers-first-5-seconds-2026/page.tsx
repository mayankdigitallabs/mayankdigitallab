import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Why Your Website Is Losing Customers in the First 5 Seconds — Mayank Digital Lab",
  description: "Your website is losing customers in the first 5 seconds. Learn the 7 biggest reasons visitors leave instantly and how to fix each one for more leads and sales.",
  alternates: {
    canonical: "https://mayankdigitallab.vercel.app/blog/website-losing-customers-first-5-seconds-2026",
  },
  openGraph: {
    title: "Why Your Website Is Losing Customers in the First 5 Seconds",
    description: "Your website is losing customers in the first 5 seconds. Learn the 7 biggest reasons visitors leave instantly and how to fix each one for more leads and sales.",
    url: "https://mayankdigitallab.vercel.app/blog/website-losing-customers-first-5-seconds-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "website losing customers — frustrated user on laptop with poor website experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Your Website Is Losing Customers in the First 5 Seconds",
    description: "Your website is losing customers in the first 5 seconds. Learn the 7 biggest reasons and how to fix them.",
    images: ["https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogWebsiteLosingCustomersPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "website-losing-customers-first-5-seconds-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

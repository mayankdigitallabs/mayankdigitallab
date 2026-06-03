import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Website Redesign Cost India 2026",
  description:
    "Find out what a website redesign costs in India in 2026. Prices for freelancers, mid agencies, and custom builds, plus what is included and what to ask.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/website-redesign-cost-india-2026",
  },
  openGraph: {
    title: "Website Redesign Cost in India 2026: What to Budget",
    description:
      "Find out what a website redesign costs in India in 2026. Prices for freelancers, mid agencies, and custom builds, plus what is included and what to ask.",
    url: "https://www.mayankdigitallabs.in/blog/website-redesign-cost-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/2678066/pexels-photo-2678066.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "website redesign cost India - developer working on redesign",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Redesign Cost in India 2026: What to Budget",
    description:
      "Find out what a website redesign costs in India in 2026. Prices for freelancers, mid agencies, and custom builds, plus what is included and what to ask.",
    images: [
      "https://images.pexels.com/photos/2678066/pexels-photo-2678066.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "website-redesign-cost-india-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

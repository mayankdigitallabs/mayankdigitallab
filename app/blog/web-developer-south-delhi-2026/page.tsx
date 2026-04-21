import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Best Web Developer in South Delhi 2026 — Complete Hiring Guide",
  description: "Looking for a skilled web developer in South Delhi? This 2026 guide covers what to look for, pricing, tech stacks, and how to hire the best developer for your project.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/web-developer-south-delhi-2026",
  },
  openGraph: {
    title: "Best Web Developer in South Delhi 2026 — Complete Hiring Guide",
    description: "Complete guide to hiring a web developer in South Delhi — skills, pricing, red flags, and top recommendations for 2026.",
    url: "https://www.mayankdigitallabs.in/blog/web-developer-south-delhi-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Web developer South Delhi — developer coding on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Web Developer in South Delhi 2026",
    description: "Complete guide to hiring a web developer in South Delhi for 2026.",
    images: ["https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function WebDeveloperSouthDelhiPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "web-developer-south-delhi-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

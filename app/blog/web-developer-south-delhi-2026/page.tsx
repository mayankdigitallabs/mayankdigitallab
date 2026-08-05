import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Best Web Developer South Delhi 2026",
  description: "Web developer in South Delhi: this 2026 guide covers pricing, tech stacks, red flags, and how to hire the right developer for your project fast and smart.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/web-developer-south-delhi-2026",
  },
  openGraph: {
    title: "Web Developer South Delhi 2026 - Hiring Guide",
    description: "Web developer in South Delhi: this 2026 guide covers pricing, tech stacks, red flags, and how to hire the right developer for your project fast and smart.",
    url: "https://www.mayankdigitallabs.in/blog/web-developer-south-delhi-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Web developer South Delhi - developer coding on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Web Developer in South Delhi 2026",
    description: "Web developer in South Delhi: this 2026 guide covers pricing, tech stacks, red flags, and how to hire the right developer for your project fast and smart.",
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

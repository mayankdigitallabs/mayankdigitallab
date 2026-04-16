import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "What is Vibe Coding? AI-Assisted Development Guide 2026 — Mayank Digital Lab",
  description: "Vibe coding lets you build real software by describing what you want in plain English — AI writes the code for you. Learn how it works, best tools, and who should use it in 2026.",
  alternates: {
    canonical: "https://mayankdigitallab.vercel.app/blog/vibe-coding-ai-assisted-development-guide-2026",
  },
  openGraph: {
    title: "What is Vibe Coding? AI-Assisted Development Guide 2026",
    description: "Vibe coding lets you build real software using plain English. No programming experience needed. Learn the best AI coding tools and how to get started in 2026.",
    url: "https://mayankdigitallab.vercel.app/blog/vibe-coding-ai-assisted-development-guide-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Vibe coding AI-assisted development guide 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What is Vibe Coding? AI-Assisted Development Guide 2026",
    description: "Build real apps using plain English — no coding needed. Complete vibe coding guide with best tools for 2026.",
    images: ["https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function VibeCodingPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "vibe-coding-ai-assisted-development-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "What is Claude Mythos? AI Security Guide 2026 — Mayank Digital Lab",
  description:
    "Claude Mythos is Anthropic's most powerful AI model — but it sent shockwaves through cybersecurity. Here's what it does, why it was pulled, and what every business must do before using it.",
  alternates: {
    canonical:
      "https://mayankdigitallab.vercel.app/blog/what-is-claude-mythos-ai-security-2026",
  },
  openGraph: {
    title:
      "What is Claude Mythos? The AI Model That Sent Shockwaves Through Cybersecurity (2026)",
    description:
      "Claude Mythos is Anthropic's most powerful AI model — but it sent shockwaves through cybersecurity. Here's what it does, why it was pulled, and what every business must do before using it.",
    url: "https://mayankdigitallab.vercel.app/blog/what-is-claude-mythos-ai-security-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Claude Mythos AI cybersecurity — Anthropic's most powerful AI model",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What is Claude Mythos? The AI That Shook Cybersecurity (2026)",
    description:
      "Anthropic's Mythos AI was pulled after sending shockwaves through cybersecurity. Here's what happened and why your business needs to act now.",
    images: [
      "https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogMythosPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "what-is-claude-mythos-ai-security-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Claude Mythos AI Security Guide 2026",
  description:
    "Claude Mythos: Anthropic's most powerful AI - it rattled cybersecurity. Learn what it does, why it was pulled, and what every business must do now in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/what-is-claude-mythos-ai-security-2026",
  },
  openGraph: {
    title: "What is Claude Mythos? AI Security Alert 2026",
    description:
      "Claude Mythos: Anthropic's most powerful AI - it rattled cybersecurity. Learn what it does, why it was pulled, and what every business must do now in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/what-is-claude-mythos-ai-security-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/14066351/pexels-photo-14066351.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Claude Mythos AI cybersecurity: Anthropic's most powerful AI model",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What is Claude Mythos? AI Security Alert 2026",
    description:
      "Claude Mythos: Anthropic's most powerful AI - it rattled cybersecurity. Learn what it does, why it was pulled, and what every business must do now in 2026.",
    images: [
      "https://images.pexels.com/photos/14066351/pexels-photo-14066351.jpeg?auto=compress&cs=tinysrgb&w=1200",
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

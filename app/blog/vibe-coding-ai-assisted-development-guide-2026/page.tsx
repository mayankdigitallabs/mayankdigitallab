import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Vibe Coding AI Development Guide 2026",
  description: "Vibe coding lets you build real software in plain English - no coding needed. Learn how it works, the best AI tools, and who should start using it 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/vibe-coding-ai-assisted-development-guide-2026",
  },
  openGraph: {
    title: "What is Vibe Coding? AI-Assisted Development Guide 2026",
    description: "Vibe coding lets you build real software in plain English - no coding needed. Learn how it works, the best AI tools, and who should start using it 2026.",
    url: "https://www.mayankdigitallabs.in/blog/vibe-coding-ai-assisted-development-guide-2026",
    siteName: "Mayank Digital Labs",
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
    description: "Vibe coding lets you build real software in plain English - no coding needed. Learn how it works, the best AI tools, and who should start using it 2026.",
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

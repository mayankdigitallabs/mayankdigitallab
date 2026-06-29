import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Best Claude Prompts for Developers",
  description:
    "The best Claude prompts for developers in 2026: debugging, refactoring, code review, docs, tests. Copy-paste templates with input examples and gotchas.",
  keywords: [
    "claude prompts for developers",
    "best claude prompts 2026",
    "claude prompt engineering",
    "claude coding prompts",
    "claude code prompts",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/best-claude-prompts-developers-2026",
  },
  openGraph: {
    title: "Best Claude Prompts for Developers 2026",
    description:
      "The best Claude prompts for developers in 2026: debugging, refactoring, code review, docs, tests. Copy-paste templates with input examples and gotchas.",
    url: "https://www.mayankdigitallabs.in/blog/best-claude-prompts-developers-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/16129728/pexels-photo-16129728.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Developer at workstation using Claude prompts for coding, debugging and code review",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Claude Prompts for Developers 2026",
    description:
      "The best Claude prompts for developers in 2026: debugging, refactoring, code review, docs, tests. Copy-paste templates with input examples and gotchas.",
    images: [
      "https://images.pexels.com/photos/16129728/pexels-photo-16129728.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "best-claude-prompts-developers-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How to Use Claude Console: Step-by-Step Guide 2026 — Mayank Digital Lab",
  description: "Learn how to use Claude Console step by step — so easy even a child can understand. Discover what tasks you can do and how it compares to Claude Chat for token usage.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-to-use-claude-console-guide-2026",
  },
  openGraph: {
    title: "How to Use Claude Console: Step-by-Step Guide 2026",
    description: "Learn how to use Claude Console step by step — so easy even a child can understand. Discover what tasks you can do and how it compares to Claude Chat for token usage.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-use-claude-console-guide-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "How to use Claude Console — developer working with AI dashboard on screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Use Claude Console: Step-by-Step Guide 2026",
    description: "Learn how to use Claude Console step by step. Discover tasks, compare it to Claude Chat, and see which uses more tokens.",
    images: ["https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogHowToUseClaudeConsolePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "how-to-use-claude-console-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

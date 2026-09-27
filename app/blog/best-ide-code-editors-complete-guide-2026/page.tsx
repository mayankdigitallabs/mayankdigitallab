import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "7 Best Code Editors 2026: Free & Paid",
  description: "Compare 7 top code editors of 2026: VS Code, Cursor AI, JetBrains and Neovim. See speed tests and pick the fastest free or paid option for your workflow.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/best-ide-code-editors-complete-guide-2026",
  },
  openGraph: {
    title: "7 Best Code Editors in 2026: Free vs Paid Picks",
    description: "Compare 7 top code editors of 2026: VS Code, Cursor AI, JetBrains and Neovim. See speed tests and pick the fastest free or paid option for your workflow.",
    url: "https://www.mayankdigitallabs.in/blog/best-ide-code-editors-complete-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "VS Code vs Cursor vs JetBrains vs Neovim 2026 - best IDE comparison India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "7 Best Code Editors in 2026: Free vs Paid Picks",
    description: "Compare 7 top code editors of 2026: VS Code, Cursor AI, JetBrains and Neovim. See speed tests and pick the fastest free or paid option for your workflow.",
    images: [
      "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogBestIDEPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "best-ide-code-editors-complete-guide-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

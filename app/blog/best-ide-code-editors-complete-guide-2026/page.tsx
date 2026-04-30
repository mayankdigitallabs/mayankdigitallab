import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "7 Best IDEs & Code Editors 2026: VS Code vs JetBrains vs Vim",
  description:
    "Compare 7 best IDEs 2026 — VS Code, JetBrains, Cursor, Vim & Neovim. Find the fastest code editor for your workflow. Free & paid options compared.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/best-ide-code-editors-complete-guide-2026",
  },
  openGraph: {
    title: "7 Best IDEs & Code Editors 2026: VS Code vs JetBrains vs Vim",
    description:
      "VS Code, JetBrains, Cursor, Vim, Neovim & more: full comparison with downloads, features, install guides, and vibe coding explained.",
    url: "https://www.mayankdigitallabs.in/blog/best-ide-code-editors-complete-guide-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "best IDE code editors 2026: developer writing code on screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "7 Best IDEs & Code Editors 2026: VS Code vs JetBrains vs Vim",
    description:
      "Compare 7 best IDEs 2026 — VS Code, JetBrains, Cursor, Vim & Neovim. Find the fastest code editor for your workflow. Free & paid options compared.",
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

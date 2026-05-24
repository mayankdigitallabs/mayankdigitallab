import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Best IDE 2026: VS Code, Cursor & Neovim",
  description: "Best IDE for coding in 2026: compare VS Code, Cursor, JetBrains, and Neovim by speed, AI features, and pricing. India developer guide — free and paid options.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/best-ide-code-editors-complete-guide-2026",
  },
  openGraph: {
    title: "Best IDE for Coding 2026: VS Code vs Cursor vs JetBrains",
    description: "Best IDE for coding in 2026: compare VS Code, Cursor, JetBrains, and Neovim by speed, AI features, and pricing. India developer guide — free and paid options.",
    url: "https://www.mayankdigitallabs.in/blog/best-ide-code-editors-complete-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "VS Code vs Cursor vs JetBrains vs Neovim 2026 — best IDE comparison India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best IDE for Coding 2026: VS Code vs Cursor vs JetBrains",
    description: "Best IDE for coding in 2026: compare VS Code, Cursor, JetBrains, and Neovim by speed, AI features, and pricing. India developer guide — free and paid options.",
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

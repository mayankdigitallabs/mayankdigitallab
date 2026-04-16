import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Best IDE & Code Editors 2026 — Complete Guide — Mayank Digital Lab",
  description:
    "Best IDE & code editors in 2026 — VS Code, JetBrains, Cursor, Vim, Neovim compared. Downloads, features, install steps, vibe coding explained. Global guide.",
  alternates: {
    canonical:
      "https://mayankdigitallab.vercel.app/blog/best-ide-code-editors-complete-guide-2026",
  },
  openGraph: {
    title: "Best IDE & Code Editors 2026 — Complete Comparison Guide [With Install Steps]",
    description:
      "VS Code, JetBrains, Cursor, Vim, Neovim & more — full comparison with downloads, features, install guides, and vibe coding explained.",
    url: "https://mayankdigitallab.vercel.app/blog/best-ide-code-editors-complete-guide-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "best IDE code editors 2026 — developer writing code on screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best IDE & Code Editors 2026 — Complete Guide",
    description:
      "Full comparison of VS Code, JetBrains, Cursor, Vim & more — with vibe coding explained.",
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

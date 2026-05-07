import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "VS Code vs JetBrains vs Cursor 2026 — Which Is Best?",
  description:
    "VS Code, JetBrains, Cursor & Vim compared — speed, AI features & cost 2026. Find which code editor fits your workflow in under 5 minutes. Free & paid.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/best-ide-code-editors-complete-guide-2026",
  },
  openGraph: {
    title: "VS Code vs JetBrains vs Cursor 2026 — Which Is Best?",
    description:
      "VS Code, JetBrains, Cursor & Vim compared — speed, AI features & cost 2026. Find which code editor fits your workflow in under 5 minutes. Free & paid.",
    url: "https://www.mayankdigitallabs.in/blog/best-ide-code-editors-complete-guide-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "VS Code vs JetBrains vs Cursor 2026 — best IDE comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VS Code vs JetBrains vs Cursor 2026 — Which Is Best?",
    description:
      "VS Code, JetBrains, Cursor & Vim compared — speed, AI features & cost 2026. Find your right code editor in 5 minutes. Free & paid.",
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

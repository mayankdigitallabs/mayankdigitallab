import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Cursor vs VS Code vs Windsurf 2026",
  description:
    "Cursor vs VS Code vs Windsurf in 2026: AI features, pricing, speed, model choice and migration. A side-by-side comparison to pick the right AI code editor.",
  keywords: [
    "cursor vs vs code",
    "cursor vs windsurf",
    "ai code editor comparison",
    "best ai code editor 2026",
    "cursor windsurf review",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/cursor-vs-vs-code-vs-windsurf-2026",
  },
  openGraph: {
    title: "Cursor vs VS Code vs Windsurf: AI Code Editors 2026",
    description:
      "Cursor vs VS Code vs Windsurf in 2026: AI features, pricing, speed, model choice and migration. A side-by-side comparison to pick the right AI code editor.",
    url: "https://www.mayankdigitallabs.in/blog/cursor-vs-vs-code-vs-windsurf-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/12902862/pexels-photo-12902862.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Developer comparing AI code editors Cursor VS Code and Windsurf on laptop" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cursor vs VS Code vs Windsurf 2026",
    description: "Cursor vs VS Code vs Windsurf in 2026: AI features, pricing, speed, model choice and migration. A side-by-side comparison to pick the right AI code editor.",
    images: ["https://images.pexels.com/photos/12902862/pexels-photo-12902862.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "cursor-vs-vs-code-vs-windsurf-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

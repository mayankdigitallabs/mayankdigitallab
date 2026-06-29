import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Best VS Code Extensions 2026",
  description:
    "The best VS Code extensions for 2026: Copilot, Error Lens, GitLens, formatters, debuggers, themes. A vetted shortlist developers actually keep installed daily.",
  keywords: [
    "best vs code extensions 2026",
    "vs code extensions developers",
    "must have vs code extensions",
    "vs code productivity",
    "vs code setup 2026",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/best-vs-code-extensions-2026",
  },
  openGraph: {
    title: "Best VS Code Extensions for 2026",
    description:
      "The best VS Code extensions for 2026: Copilot, Error Lens, GitLens, formatters, debuggers, themes. A vetted shortlist developers actually keep installed daily.",
    url: "https://www.mayankdigitallabs.in/blog/best-vs-code-extensions-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/6804080/pexels-photo-6804080.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Developer at workstation with multiple monitors running VS Code with extensions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best VS Code Extensions for 2026",
    description: "The best VS Code extensions for 2026: Copilot, Error Lens, GitLens, formatters, debuggers, themes. A vetted shortlist developers actually keep installed daily.",
    images: ["https://images.pexels.com/photos/6804080/pexels-photo-6804080.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "best-vs-code-extensions-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Will AI Replace Software Engineers? The Truth in 2026 — Mayank Digital Labs",
  description:
    "Will AI replace software engineers in 2026? Discover what the data says, which jobs are safe, and how developers can future-proof their careers today.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/will-ai-replace-software-engineers-2026",
  },
  openGraph: {
    title: "Will AI Replace Software Engineers? The Truth in 2026",
    description:
      "Will AI replace software engineers in 2026? Discover what the data says, which jobs are safe, and how developers can future-proof their careers today.",
    url: "https://www.mayankdigitallabs.in/blog/will-ai-replace-software-engineers-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Will AI replace software engineers — developer working with code",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Will AI Replace Software Engineers? The Truth in 2026",
    description:
      "Will AI replace software engineers in 2026? What the data says, which jobs are safe, and how to future-proof your career.",
    images: [
      "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function WillAiReplaceSoftwareEngineers2026Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "will-ai-replace-software-engineers-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

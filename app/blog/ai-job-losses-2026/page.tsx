import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Job Losses & Pink Slips 2026",
  description:
    "AI is eliminating jobs across industries in 2026. See real layoff data, which roles are most at risk, what skills stay safe, and how workers can adapt now.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/ai-job-losses-2026",
  },
  openGraph: {
    title: "AI Job Losses & Pink Slips 2026: Who Gets Cut?",
    description:
      "AI is eliminating jobs across industries in 2026. See real layoff data, which roles are most at risk, what skills stay safe, and how workers can adapt now.",
    url: "https://www.mayankdigitallabs.in/blog/ai-job-losses-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3760790/pexels-photo-3760790.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "AI job losses 2026 - worker at desk with layoff notice",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Job Losses & Pink Slips 2026: Who Gets Cut?",
    description:
      "AI is eliminating jobs across industries in 2026. See real layoff data, which roles are most at risk, what skills stay safe, and how workers can adapt now.",
    images: [
      "https://images.pexels.com/photos/3760790/pexels-photo-3760790.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogAiJobLosses2026Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "ai-job-losses-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Docker vs XAMPP vs Laragon: Best Local Dev Environment 2026 — Mayank Digital Lab",
  description: "Docker vs XAMPP vs Laragon: which local development environment is best in 2026? Full comparison of speed, setup, pros, cons, and who should use each tool.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/docker-vs-xampp-vs-laragon-local-dev-2026",
  },
  openGraph: {
    title: "Docker vs XAMPP vs Laragon: Best Local Dev Environment 2026",
    description: "Docker vs XAMPP vs Laragon: which local development environment is best in 2026? Full comparison of speed, setup, pros, cons, and who should use each tool.",
    url: "https://www.mayankdigitallabs.in/blog/docker-vs-xampp-vs-laragon-local-dev-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Docker vs XAMPP vs Laragon: best local development environment comparison 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Docker vs XAMPP vs Laragon: Best Local Dev Environment 2026",
    description: "Full comparison: Docker vs XAMPP vs Laragon — speed, setup, pros, cons, and which one to pick in 2026.",
    images: ["https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogDockerVsXamppVsLaragonPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "docker-vs-xampp-vs-laragon-local-dev-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

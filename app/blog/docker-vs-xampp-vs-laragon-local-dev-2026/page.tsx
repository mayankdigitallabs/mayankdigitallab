import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Docker vs XAMPP vs Laragon 2026: Which Local Setup Is Best?",
  description: "Docker vs XAMPP vs Laragon in 2026: compare setup time, performance, and developer workflow to choose the best local environment for your projects.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/docker-vs-xampp-vs-laragon-local-dev-2026",
  },
  openGraph: {
    title: "Docker vs XAMPP vs Laragon 2026: Which Local Setup Is Best?",
    description: "Docker vs XAMPP vs Laragon in 2026: compare setup time, performance, and developer workflow to choose the best local environment for your projects.",
    url: "https://www.mayankdigitallabs.in/blog/docker-vs-xampp-vs-laragon-local-dev-2026",
    siteName: "Mayank Digital Labs",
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
    title: "Docker vs XAMPP vs Laragon 2026: Which Local Setup Is Best?",
    description: "Docker vs XAMPP vs Laragon in 2026: compare setup time, performance, and developer workflow to choose the best local environment for your projects.",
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

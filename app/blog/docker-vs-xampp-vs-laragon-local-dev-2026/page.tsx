import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Laragon vs Docker vs XAMPP 2026",
  description: "Laragon vs Docker vs XAMPP 2026 - speed, setup time, RAM usage, and ease of use compared. Which local dev environment wins for PHP, Laravel, and WordPress?",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/docker-vs-xampp-vs-laragon-local-dev-2026",
  },
  openGraph: {
    title: "Laragon vs Docker vs XAMPP 2026: Which Local Dev Env Wins?",
    description: "Laragon vs Docker vs XAMPP 2026 - speed, setup time, RAM usage, and ease of use compared. Which local dev environment wins for PHP, Laravel, and WordPress?",
    url: "https://www.mayankdigitallabs.in/blog/docker-vs-xampp-vs-laragon-local-dev-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Laragon vs Docker vs XAMPP: best local development environment comparison 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Laragon vs Docker vs XAMPP 2026: Which Local Dev Env Wins?",
    description: "Laragon vs Docker vs XAMPP 2026 - speed, setup time, RAM usage, and ease of use compared. Which local dev environment wins for PHP, Laravel, and WordPress?",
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

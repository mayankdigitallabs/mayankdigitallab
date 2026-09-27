import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Laragon vs Docker vs XAMPP: 2026 Test",
  description: "Laragon, Docker and XAMPP tested head to head in 2026 for setup time, RAM use and speed. See the fastest local dev tool for PHP, Laravel and WordPress work.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/docker-vs-xampp-vs-laragon-local-dev-2026",
  },
  openGraph: {
    title: "Laragon vs Docker vs XAMPP 2026: Speed Test Results",
    description: "Laragon, Docker and XAMPP tested head to head in 2026 for setup time, RAM use and speed. See the fastest local dev tool for PHP, Laravel and WordPress work.",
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
    title: "Laragon vs Docker vs XAMPP 2026: Speed Test Results",
    description: "Laragon, Docker and XAMPP tested head to head in 2026 for setup time, RAM use and speed. See the fastest local dev tool for PHP, Laravel and WordPress work.",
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

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "WordPress Developer Noida 2026",
  description: "Looking for a WordPress developer in Noida? Learn what they do, how much they charge, and how to hire the right one for your business website in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/wordpress-developer-noida-2026",
  },
  openGraph: {
    title: "WordPress Developer in Noida 2026 - Hire Guide & Costs",
    description: "Looking for a WordPress developer in Noida? Learn what they do, how much they charge, and how to hire the right one for your business website in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/wordpress-developer-noida-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/16125027/pexels-photo-16125027.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "WordPress developer Noida - WordPress admin dashboard on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress Developer Noida 2026 - Hire Guide & Costs",
    description: "Looking for a WordPress developer in Noida? Learn what they do, how much they charge, and how to hire the right one for your business website in 2026.",
    images: ["https://images.pexels.com/photos/16125027/pexels-photo-16125027.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function WordPressDeveloperNoidaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "wordpress-developer-noida-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

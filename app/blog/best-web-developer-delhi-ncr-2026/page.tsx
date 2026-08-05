import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Best Web Developer Delhi NCR 2026",
  description: "Looking for the best web developer in Delhi NCR? Learn what skills to check, how to hire right, and what results a top web developer delivers in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/best-web-developer-delhi-ncr-2026",
  },
  openGraph: {
    title: "Best Web Developer in Delhi NCR 2026 - How to Hire Right",
    description: "Looking for the best web developer in Delhi NCR? Learn what skills to check, how to hire right, and what results a top web developer delivers in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/best-web-developer-delhi-ncr-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Best web developer Delhi NCR - code on screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Web Developer in Delhi NCR 2026",
    description: "How to find and hire the best web developer in Delhi NCR - skills, costs, and tips for 2026.",
    images: ["https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BestWebDeveloperDelhiNCRPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "best-web-developer-delhi-ncr-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

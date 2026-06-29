import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Vercel vs Netlify vs Railway 2026",
  description:
    "Vercel vs Netlify vs Railway in 2026: pricing, performance, DX, region support, India billing. Pick the right hosting platform for your Next.js or Node app.",
  keywords: [
    "vercel vs netlify vs railway",
    "best hosting for next js",
    "railway vs vercel",
    "netlify vs vercel pricing",
    "best hosting 2026 india",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/vercel-vs-netlify-vs-railway-2026",
  },
  openGraph: {
    title: "Vercel vs Netlify vs Railway: Hosting Comparison 2026",
    description:
      "Vercel vs Netlify vs Railway in 2026: pricing, performance, DX, region support, India billing. Pick the right hosting platform for your Next.js or Node app.",
    url: "https://www.mayankdigitallabs.in/blog/vercel-vs-netlify-vs-railway-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/17323801/pexels-photo-17323801.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Modern data center server racks for hosting comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vercel vs Netlify vs Railway 2026",
    description: "Vercel vs Netlify vs Railway in 2026: pricing, performance, DX, region support, India billing. Pick the right hosting platform for your Next.js or Node app.",
    images: ["https://images.pexels.com/photos/17323801/pexels-photo-17323801.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "vercel-vs-netlify-vs-railway-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

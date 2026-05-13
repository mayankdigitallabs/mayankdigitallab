import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Vercel Free Hosting: Why Developers Are Switching 2026",
  description:
    "Vercel offers free hosting with no expiry, free SSL, and global CDN — beating Hostinger and GoDaddy on speed and cost. Here's why developers are switching in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/vercel-free-hosting-why-developers-switch-2026",
  },
  openGraph: {
    title: "Vercel Free Hosting: Why Developers Are Switching 2026",
    description:
      "Vercel offers free hosting with no expiry, free SSL, and global CDN — beating Hostinger and GoDaddy on speed and cost. Here's why developers are switching in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/vercel-free-hosting-why-developers-switch-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181316/pexels-photo-1181316.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Vercel free hosting — developer deploying website with no expiry and free SSL",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vercel Free Hosting: Why Developers Are Switching 2026",
    description:
      "Vercel free hosting — no expiry, free SSL, global CDN. Here's why it beats Hostinger and GoDaddy in 2026.",
    images: [
      "https://images.pexels.com/photos/1181316/pexels-photo-1181316.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function VercelFreeHostingPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "vercel-free-hosting-why-developers-switch-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

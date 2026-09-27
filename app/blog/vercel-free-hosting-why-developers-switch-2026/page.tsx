import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Vercel Free Hosting: Why Switch 2026",
  description:
    "Vercel free hosting includes no expiry, free SSL and a global CDN in 2026, beating Hostinger and GoDaddy on speed. See why developers are switching this year.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/vercel-free-hosting-why-developers-switch-2026",
  },
  openGraph: {
    title: "Vercel Free Hosting 2026: Is It Really Worth It?",
    description:
      "Vercel free hosting includes no expiry, free SSL and a global CDN in 2026, beating Hostinger and GoDaddy on speed. See why developers are switching this year.",
    url: "https://www.mayankdigitallabs.in/blog/vercel-free-hosting-why-developers-switch-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181316/pexels-photo-1181316.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Vercel free hosting - developer deploying website with no expiry and free SSL",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vercel Free Hosting 2026: Is It Really Worth It?",
    description:
      "Vercel free hosting includes no expiry, free SSL and a global CDN in 2026, beating Hostinger and GoDaddy on speed. See why developers are switching this year.",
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

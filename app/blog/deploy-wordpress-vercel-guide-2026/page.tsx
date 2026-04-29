import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How to Deploy WordPress on Vercel in 2026 — Complete Guide",
  description:
    "Learn how to deploy WordPress on Vercel in 2026. Step-by-step guide using WordPress as headless CMS with Next.js frontend deployed on Vercel — free and fast.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/deploy-wordpress-vercel-guide-2026",
  },
  openGraph: {
    title: "How to Deploy WordPress on Vercel in 2026 — Complete Guide",
    description:
      "Learn how to deploy WordPress on Vercel in 2026. Step-by-step guide using WordPress as headless CMS with Next.js frontend deployed on Vercel — free and fast.",
    url: "https://www.mayankdigitallabs.in/blog/deploy-wordpress-vercel-guide-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "deploy WordPress on Vercel complete guide 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Deploy WordPress on Vercel in 2026 — Complete Guide",
    description:
      "Step-by-step guide to deploying WordPress on Vercel using headless CMS + Next.js.",
    images: [
      "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "deploy-wordpress-vercel-guide-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

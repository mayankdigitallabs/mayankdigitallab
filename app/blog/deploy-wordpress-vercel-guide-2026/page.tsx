import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Deploy WordPress on Vercel 2026: Step-by-Step Setup Guide",
  description: "Deploy WordPress on Vercel in 2026 with this step-by-step guide. Learn hosting setup, performance tips, and common issues to avoid in production.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/deploy-wordpress-vercel-guide-2026",
  },
  openGraph: {
    title: "Deploy WordPress on Vercel 2026: Step-by-Step Setup Guide",
    description: "Deploy WordPress on Vercel in 2026 with this step-by-step guide. Learn hosting setup, performance tips, and common issues to avoid in production.",
    url: "https://www.mayankdigitallabs.in/blog/deploy-wordpress-vercel-guide-2026",
    siteName: "Mayank Digital Labs",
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
    title: "Deploy WordPress on Vercel 2026: Step-by-Step Setup Guide",
    description: "Deploy WordPress on Vercel in 2026 with this step-by-step guide. Learn hosting setup, performance tips, and common issues to avoid in production.",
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

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Hostinger Affiliate Marketing Guide 2026 — Mayank Digital Lab",
  description: "Learn how to do affiliate marketing with Hostinger in 2026. Step-by-step guide to earn passive income — commissions, strategies, and real tips for beginners.",
  alternates: {
    canonical: "https://mayankdigitallab.vercel.app/blog/how-to-do-affiliate-marketing-with-hostinger-2026",
  },
  openGraph: {
    title: "Hostinger Affiliate Marketing Guide 2026 — Earn Passive Income",
    description: "Step-by-step guide to earn passive income with Hostinger affiliate marketing in 2026. Commissions, strategies, and real tips for beginners.",
    url: "https://mayankdigitallab.vercel.app/blog/how-to-do-affiliate-marketing-with-hostinger-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/6476808/pexels-photo-6476808.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Hostinger affiliate marketing — earn passive income promoting web hosting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hostinger Affiliate Marketing Guide 2026",
    description: "Earn passive income promoting Hostinger. Complete step-by-step affiliate guide for beginners in 2026.",
    images: ["https://images.pexels.com/photos/6476808/pexels-photo-6476808.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "how-to-do-affiliate-marketing-with-hostinger-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Claude API Pricing: Lower Your Cost",
  description:
    "Claude API pricing in 2026 broken down: input vs output costs, model tiers, caching tricks, and 8 ways to cut your monthly Claude bill without losing quality.",
  keywords: [
    "claude api pricing",
    "claude api cost",
    "anthropic api pricing 2026",
    "claude prompt caching",
    "claude api cost optimization",
  ],
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/claude-api-pricing-guide",
  },
  openGraph: {
    title: "Claude API Pricing Explained: Lower Your Cost in 2026",
    description:
      "Claude API pricing in 2026 broken down: input vs output costs, model tiers, caching tricks, and 8 ways to cut your monthly Claude bill without losing quality.",
    url: "https://www.mayankdigitallabs.in/blog/claude-api-pricing-guide",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/9553909/pexels-photo-9553909.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Developer reviewing Claude API pricing and token usage across multiple monitors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude API Pricing Guide 2026",
    description:
      "Claude API pricing in 2026 broken down: input vs output costs, model tiers, caching tricks, and 8 ways to cut your monthly Claude bill without losing quality.",
    images: [
      "https://images.pexels.com/photos/9553909/pexels-photo-9553909.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "claude-api-pricing-guide.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

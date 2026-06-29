import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Tools for Small Business India 2026",
  description:
    "Best AI tools for small businesses in India in 2026: chatbots, content, CRM, finance, design. Practical picks with INR pricing and what each one is good for.",
  keywords: [
    "ai tools for small business india",
    "ai tools india 2026",
    "best ai for smb india",
    "ai tools indian business",
    "small business ai tools",
  ],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-tools-small-business-india-2026" },
  openGraph: {
    title: "AI Tools for Small Business in India 2026",
    description: "Best AI tools for small businesses in India in 2026: chatbots, content, CRM, finance, design. Practical picks with INR pricing and what each one is good for.",
    url: "https://www.mayankdigitallabs.in/blog/ai-tools-small-business-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/12495827/pexels-photo-12495827.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Indian small business owner organising merchandise, AI tools for small business" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Tools for Small Business India 2026",
    description: "Best AI tools for small businesses in India in 2026: chatbots, content, CRM, finance, design. Practical picks with INR pricing and what each one is good for.",
    images: ["https://images.pexels.com/photos/12495827/pexels-photo-12495827.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-tools-small-business-india-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

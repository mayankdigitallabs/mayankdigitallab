import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "How to Make Money With AI in 2026",
  description:
    "How to make money with AI in 2026: realistic income paths for Indian creators, side hustles to skip, prompts that pay, AI agency micro-services that scale.",
  keywords: [
    "how to make money with ai",
    "ai side hustle india",
    "earn money with ai 2026",
    "ai income paths",
    "ai agency micro services",
  ],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/how-to-make-money-with-ai-2026" },
  openGraph: {
    title: "How to Make Money With AI in 2026",
    description: "How to make money with AI in 2026: realistic income paths for Indian creators, side hustles to skip, prompts that pay, AI agency micro-services that scale.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-make-money-with-ai-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/5980800/pexels-photo-5980800.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Money on laptop keyboard, how to make money with AI in 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Make Money With AI in 2026",
    description: "How to make money with AI in 2026: realistic income paths for Indian creators, side hustles to skip, prompts that pay, AI agency micro-services that scale.",
    images: ["https://images.pexels.com/photos/5980800/pexels-photo-5980800.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "how-to-make-money-with-ai-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

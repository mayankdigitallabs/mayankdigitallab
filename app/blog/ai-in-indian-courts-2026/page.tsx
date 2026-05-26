import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI in Indian Courts 2026",
  description: "AI is transforming Indian courts with SUPACE, LIMBS, and legal research tools. Learn how AI helps access to justice, its limitations, and what it means for lawyers.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-in-indian-courts-2026" },
  openGraph: {
    title: "AI in Indian Courts: SUPACE, LIMBS & Legal AI Tools in 2026",
    description: "AI is transforming Indian courts with SUPACE, LIMBS, and legal research tools. Learn how AI helps access to justice, its limitations, and what it means for lawyers.",
    url: "https://www.mayankdigitallabs.in/blog/ai-in-indian-courts-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/5669604/pexels-photo-5669604.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI in Indian courts 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI in Indian Courts: SUPACE, LIMBS & Legal AI in 2026",
    description: "AI is transforming Indian courts with SUPACE, LIMBS, and legal research tools. Learn how AI helps access to justice, its limitations, and what it means for lawyers.",
    images: ["https://images.pexels.com/photos/5669604/pexels-photo-5669604.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-in-indian-courts-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Hallucinations: Why AI Lies 2026",
  description: "AI hallucinations cause chatbots to invent facts confidently. Learn why ChatGPT and Claude lie, see real examples, and discover 7 ways to reduce AI errors.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-hallucinations-why-ai-lies-2026" },
  openGraph: {
    title: "AI Hallucinations: Why AI Models Lie and Make Things Up",
    description: "AI hallucinations cause chatbots to invent facts confidently. Learn why ChatGPT and Claude lie, see real examples, and discover 7 ways to reduce AI errors.",
    url: "https://www.mayankdigitallabs.in/blog/ai-hallucinations-why-ai-lies-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3761553/pexels-photo-3761553.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI hallucinations explained" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Hallucinations: Why AI Lies and Makes Things Up in 2026",
    description: "AI hallucinations cause chatbots to invent facts confidently. Learn why ChatGPT and Claude lie, see real examples, and discover 7 ways to reduce AI errors.",
    images: ["https://images.pexels.com/photos/3761553/pexels-photo-3761553.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-hallucinations-why-ai-lies-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

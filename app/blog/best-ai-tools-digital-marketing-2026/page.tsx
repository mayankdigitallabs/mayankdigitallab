import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Best AI Tools for Digital Marketing",
  description:
    "Best AI tools for digital marketing in 2026: SEO, content, ads, social, analytics. A working marketer's list with what each tool does and what it costs in INR.",
  keywords: [
    "best ai tools for digital marketing 2026",
    "ai marketing tools india",
    "ai seo tools",
    "ai content tools",
    "ai ads tools 2026",
  ],
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/best-ai-tools-digital-marketing-2026" },
  openGraph: {
    title: "Best AI Tools for Digital Marketing 2026",
    description: "Best AI tools for digital marketing in 2026: SEO, content, ads, social, analytics. A working marketer's list with what each tool does and what it costs in INR.",
    url: "https://www.mayankdigitallabs.in/blog/best-ai-tools-digital-marketing-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Marketing analytics dashboard with AI tools for digital marketing 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best AI Tools for Digital Marketing 2026",
    description: "Best AI tools for digital marketing in 2026: SEO, content, ads, social, analytics. A working marketer's list with what each tool does and what it costs in INR.",
    images: ["https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "best-ai-tools-digital-marketing-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

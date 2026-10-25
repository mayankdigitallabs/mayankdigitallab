import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Religious Leaders Temples 2026",
  description: "AI-powered robot priests, virtual saints, and temple chatbots are changing religion in 2026. Learn real examples from India and Japan, and the ethical debates.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-religious-leaders-temples-2026" },
  openGraph: {
    title: "AI Religious Leaders and Temples: Robot Priests in 2026",
    description: "AI-powered robot priests, virtual saints, and temple chatbots are changing religion in 2026. Learn real examples from India and Japan, and the ethical debates.",
    url: "https://www.mayankdigitallabs.in/blog/ai-religious-leaders-temples-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/30563026/pexels-photo-30563026.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI religious leaders temples" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Religious Leaders and Temples: Robot Priests in 2026",
    description: "AI-powered robot priests, virtual saints, and temple chatbots are changing religion in 2026. Learn real examples from India and Japan, and the ethical debates.",
    images: ["https://images.pexels.com/photos/30563026/pexels-photo-30563026.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-religious-leaders-temples-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

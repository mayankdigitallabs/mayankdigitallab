import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { getBlogPostBySlug } from "@/data/blogs";
import { siteConfig } from "@/data/site";
import { BlogPostLayout } from "@/components/BlogPostLayout";

export function generateMetadata(): Metadata {
  const post = getBlogPostBySlug("claude-vs-chatgpt-vs-gemini-comparison-2026")!;
  return {
    title: "Which AI Wins: Claude, GPT, Gemini?",
    description: post.description,
    keywords: post.keywords ?? [],
    authors: [{ name: "Mayank Digital Lab" }],
    alternates: { canonical: `${siteConfig.domain}/blog/${post.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${siteConfig.domain}/blog/${post.slug}`,
      siteName: "Mayank Digital Lab",
      locale: "en_US",
      images: [
        {
          url: "https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=1200",
          width: 1200,
          height: 630,
          alt: "Claude vs ChatGPT vs Gemini AI comparison 2026 - three AI assistants on screen",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [
        "https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=1200",
      ],
    },
  };
}

export default function ClaudeVsChatgptVsGeminiPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "claude-vs-chatgpt-vs-gemini-comparison-2026.html"),
    "utf8"
  );
  const post = getBlogPostBySlug("claude-vs-chatgpt-vs-gemini-comparison-2026")!;
  return <BlogPostLayout post={post} html={html} />;
}

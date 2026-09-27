import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { getBlogPostBySlug } from "@/data/blogs";
import { siteConfig } from "@/data/site";
import { BlogPostLayout } from "@/components/BlogPostLayout";

export function generateMetadata(): Metadata {
  const post = getBlogPostBySlug("claude-se-code-kaise-likhwao-guide-2026")!;
  return {
    title: "Claude se Code Guide 2026",
    description: post.description,
    keywords: post.keywords ?? [],
    authors: [{ name: "Mayank Digital Labs" }],
    alternates: { canonical: `${siteConfig.domain}/blog/${post.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${siteConfig.domain}/blog/${post.slug}`,
      siteName: "Mayank Digital Labs",
      locale: "en_US",
      images: [
        {
          url: "https://images.pexels.com/photos/34803986/pexels-photo-34803986.jpeg?auto=compress&cs=tinysrgb&w=1200",
          width: 1200,
          height: 630,
          alt: "Claude se code likhwao - AI generating code on developer screen step by step",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [
        "https://images.pexels.com/photos/34803986/pexels-photo-34803986.jpeg?auto=compress&cs=tinysrgb&w=1200",
      ],
    },
  };
}

export default function ClaudeSeCodeKaiseLikhwaoPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "claude-se-code-kaise-likhwao-guide-2026.html"),
    "utf8"
  );
  const post = getBlogPostBySlug("claude-se-code-kaise-likhwao-guide-2026")!;
  return <BlogPostLayout post={post} html={html} />;
}

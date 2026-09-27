import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { getBlogPostBySlug } from "@/data/blogs";
import { siteConfig } from "@/data/site";
import { BlogPostLayout } from "@/components/BlogPostLayout";

export function generateMetadata(): Metadata {
  const post = getBlogPostBySlug("what-is-mcp-model-context-protocol-guide-2026")!;
  return {
    title: "What is MCP? Beginners Guide 2026",
    description: post.description,
    keywords: post.keywords ?? [],
    authors: [{ name: "Mayank Digital Labs" }],
    alternates: { canonical: `${siteConfig.domain}/blog/${post.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      title: "What is MCP (Model Context Protocol)? 2026 Guide",
      description: post.description,
      url: `${siteConfig.domain}/blog/${post.slug}`,
      siteName: "Mayank Digital Labs",
      locale: "en_US",
      images: [
        {
          url: "https://images.pexels.com/photos/34804007/pexels-photo-34804007.jpeg?auto=compress&cs=tinysrgb&w=1200",
          width: 1200,
          height: 630,
          alt: "What is MCP Model Context Protocol - Claude connecting to real tools and APIs diagram",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "What is MCP (Model Context Protocol)? 2026 Guide",
      description: post.description,
      images: [
        "https://images.pexels.com/photos/34804007/pexels-photo-34804007.jpeg?auto=compress&cs=tinysrgb&w=1200",
      ],
    },
  };
}

export default function WhatIsMcpModelContextProtocolGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "what-is-mcp-model-context-protocol-guide-2026.html"),
    "utf8"
  );
  const post = getBlogPostBySlug("what-is-mcp-model-context-protocol-guide-2026")!;
  return <BlogPostLayout post={post} html={html} />;
}

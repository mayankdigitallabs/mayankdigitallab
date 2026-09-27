import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { getBlogPostBySlug } from "@/data/blogs";
import { siteConfig } from "@/data/site";
import { BlogPostLayout } from "@/components/BlogPostLayout";

export function generateMetadata(): Metadata {
  const post = getBlogPostBySlug("claude-mcp-n8n-automation-guide-2026")!;
  return {
    title: "Claude MCP n8n Automation Guide 2026",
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
          url: "https://images.pexels.com/photos/15406292/pexels-photo-15406292.jpeg?auto=compress&cs=tinysrgb&w=1200",
          width: 1200,
          height: 630,
          alt: "Claude MCP with n8n automation guide - AI agent workflow architecture",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [
        "https://images.pexels.com/photos/15406292/pexels-photo-15406292.jpeg?auto=compress&cs=tinysrgb&w=1200",
      ],
    },
  };
}

export default function ClaudeMcpN8nAutomationGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "claude-mcp-n8n-automation-guide-2026.html"),
    "utf8"
  );
  const post = getBlogPostBySlug("claude-mcp-n8n-automation-guide-2026")!;
  return <BlogPostLayout post={post} html={html} />;
}

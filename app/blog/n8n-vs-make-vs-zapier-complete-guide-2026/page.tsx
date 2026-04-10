import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { getBlogPostBySlug } from "@/data/blogs";
import { siteConfig } from "@/data/site";
import { BlogPostLayout } from "@/components/BlogPostLayout";

export function generateMetadata(): Metadata {
  const post = getBlogPostBySlug("n8n-vs-make-vs-zapier-complete-guide-2026")!;
  return {
    title: `${post.title} | Mayank Digital Lab`,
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
      siteName: "Mayank Digital Lab"
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description }
  };
}

export default function N8nVsMakeVsZapierGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "n8n-vs-make-vs-zapier-complete-guide-2026.html"),
    "utf8"
  );
  const post = getBlogPostBySlug("n8n-vs-make-vs-zapier-complete-guide-2026")!;
  return <BlogPostLayout post={post} html={html} />;
}

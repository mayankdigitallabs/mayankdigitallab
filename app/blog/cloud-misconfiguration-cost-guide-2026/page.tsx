import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { getBlogPostBySlug } from "@/data/blogs";
import { siteConfig } from "@/data/site";
import { BlogPostLayout } from "@/components/BlogPostLayout";

export function generateMetadata(): Metadata {
  const post = getBlogPostBySlug("cloud-misconfiguration-cost-guide-2026")!;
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
      siteName: "Mayank Digital Lab",
      locale: "en_US",
      images: [{ url: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Cloud misconfiguration security risks and prevention 2026" }]
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: ["https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1200"] }
  };
}

export default function CloudMisconfigurationPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "cloud-misconfiguration-cost-guide-2026.html"),
    "utf8"
  );
  const post = getBlogPostBySlug("cloud-misconfiguration-cost-guide-2026")!;
  return <BlogPostLayout post={post} html={html} />;
}

import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { getBlogPostBySlug } from "@/data/blogs";
import { siteConfig } from "@/data/site";
import { BlogPostLayout } from "@/components/BlogPostLayout";

export function generateMetadata(): Metadata {
  const post = getBlogPostBySlug("cloud-misconfiguration-cost-guide-2026")!;
  const desc = "Cloud misconfiguration costs businesses billions yearly. Learn the real costs, common mistakes, and proven steps to prevent cloud security breaches in 2026.";
  const ogTitle = "Cloud Misconfiguration: Real Cost & Prevention 2026";
  return {
    title: "Cloud Misconfiguration Cost 2026",
    description: desc,
    keywords: post.keywords ?? [],
    authors: [{ name: "Mayank Digital Labs" }],
    alternates: { canonical: `${siteConfig.domain}/blog/${post.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      title: ogTitle,
      description: desc,
      url: `${siteConfig.domain}/blog/${post.slug}`,
      siteName: "Mayank Digital Labs",
      locale: "en_US",
      images: [{ url: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "Cloud misconfiguration security risks and prevention 2026" }]
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: desc, images: ["https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1200"] }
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

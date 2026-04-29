import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import type { BlogPost } from "@/data/blogs";
import { getBlogPostBySlug, getAllBlogPosts } from "@/data/blogs";
import { siteConfig } from "@/data/site";
import { BlogPostLayout } from "@/components/BlogPostLayout";

type BlogPageParams = {
  slug: string;
};

export async function generateMetadata({ params }: { params: Promise<BlogPageParams> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Blog post not found | Mayank Digital Lab",
      description: "The requested blog post could not be found.",
      robots: { index: false, follow: false }
    };
  }

  return {
    title: `${post.title} | Mayank Digital Lab`,
    description: post.description,
    keywords: post.keywords ?? [post.title, "Mayank Digital Lab", "AI blog"],
    authors: [{ name: "Mayank Digital Lab" }],
    alternates: {
      canonical: `${siteConfig.domain}/blog/${post.slug}`
    },
    robots: {
      index: true,
      follow: true
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${siteConfig.domain}/blog/${post.slug}`,
      siteName: "Mayank Digital Lab"
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      creator: "@mayankdigitallab"
    }
  };
}

export function generateStaticParams() {
  return getAllBlogPosts()
    .filter((post) => post.slug !== "what-is-mcp-model-context-protocol")
    .map((post) => ({ slug: post.slug }));
}


export default async function BlogPost({ params }: { params: Promise<BlogPageParams> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const htmlPath = path.join(process.cwd(), "data", `${slug}.html`);
  let html = "";
  try {
    html = fs.readFileSync(htmlPath, "utf8");
  } catch {
    notFound();
  }

  return <BlogPostLayout post={post} html={html} />;
}

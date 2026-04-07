import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { getAllBlogPosts } from "@/data/blogs";
import { BlogClient } from "@/components/BlogClient";

export const metadata: Metadata = {
  title: "Blog | Mayank Digital Lab",
  description:
    "Read expert articles on AI automation, MCP integrations, B2B sales systems, SEO, and conversion-driven web strategy. New blog posts appear automatically in the Mayank Digital Lab blog.",
  keywords: [
    "AI automation blog",
    "MCP blog",
    "B2B growth content",
    "SEO blog",
    "digital strategy",
    "Claude MCP",
    "AI integration"
  ],
  alternates: {
    canonical: "/blog"
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: "Blog | Mayank Digital Lab",
    description:
      "Read expert articles on AI automation, MCP integrations, B2B sales systems, SEO, and conversion-driven web strategy.",
    url: `${siteConfig.domain}/blog`,
    type: "website",
    siteName: "Mayank Digital Lab"
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Mayank Digital Lab",
    description:
      "Expert articles on AI automation, MCP integrations, B2B growth, and SEO. New blog posts appear automatically.",
    creator: "@mayankdigitallab"
  }
};

export default function BlogPage() {
  const blogPosts = getAllBlogPosts();

  return <BlogClient initialBlogPosts={blogPosts} />;
}

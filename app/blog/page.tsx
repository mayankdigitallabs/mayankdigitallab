import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { getAllBlogPosts } from "@/data/blogs";
import { BlogClient } from "@/components/BlogClient";

export const metadata: Metadata = {
  title: "Digital Marketing Blog 2026 | SEO, AI & Automation",
  description:
    "Expert guides on SEO, AI automation, n8n, MCP integrations, Google Ads, and digital marketing for businesses worldwide. Free, practical advice published daily.",
  keywords: [
    "digital marketing blog 2026",
    "SEO tips blog",
    "AI automation blog",
    "MCP tutorial blog",
    "n8n automation guide",
    "Google Ads tips",
    "website development blog",
    "AI tools for business"
  ],
  alternates: {
    canonical: "/blog"
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: "Digital Marketing Blog 2026: SEO, AI & Automation | Mayank Digital Labs",
    description:
      "Free guides on SEO, AI automation, MCP, n8n, Google Ads, and website strategy for businesses worldwide.",
    url: `${siteConfig.domain}/blog`,
    type: "website",
    locale: "en_US",
    siteName: "Mayank Digital Labs"
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Blog 2026: SEO, AI & Automation | Mayank Digital Labs",
    description:
      "Free daily guides on SEO, AI automation, n8n, MCP, Google Ads, and digital marketing strategy.",
    creator: "@mayankdigitallabs"
  }
};

export default function BlogPage() {
  const blogPosts = getAllBlogPosts().filter(p => p.showInListing !== false);

  return <BlogClient initialBlogPosts={blogPosts} />;
}

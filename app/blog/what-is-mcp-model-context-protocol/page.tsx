import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { getBlogPostBySlug } from "@/data/blogs";
import { BlogPostLayout } from "@/components/BlogPostLayout";

export const metadata: Metadata = {
  title: "What is MCP (Model Context Protocol)? Complete Guide 2026 — How AI Connects to Everything",
  description: "Learn what MCP (Model Context Protocol) is, how it works, and how people worldwide use it. Step-by-step setup guide, 20 real-world use cases, code examples, and architecture diagrams. Easy enough for beginners, deep enough for developers.",
  keywords: "MCP, Model Context Protocol, MCP tutorial, MCP guide, MCP setup, Claude MCP, AI tools integration, MCP server, MCP client, MCP examples, anthropic MCP, AI protocol, LLM tools, AI integration 2026",
  authors: [{ name: "Mayank Digital Lab" }],
  robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  alternates: {
    canonical: "https://mayankdigitallab.vercel.app/blog/what-is-mcp-model-context-protocol"
  },
  openGraph: {
    type: "article",
    siteName: "Mayank Digital Lab",
    title: "What is MCP (Model Context Protocol)? Complete Guide 2026",
    description: "Learn how MCP lets AI connect to files, GitHub, Gmail, databases, and 200+ tools. Step-by-step setup, 20 real-world use cases, and code examples — for everyone from beginners to developers.",
    url: "https://mayankdigitallab.vercel.app/blog/what-is-mcp-model-context-protocol",
    images: [
      {
        url: "https://mayankdigitallab.vercel.app/og-mcp-guide.png",
        width: 1200,
        height: 630,
        alt: "MCP Model Context Protocol — Complete Guide 2026 covering architecture, setup, and real-world use cases"
      }
    ],
    locale: "en_US",
    publishedTime: "2026-04-06T00:00:00+00:00",
    modifiedTime: "2026-04-06T00:00:00+00:00"
  },
  twitter: {
    card: "summary_large_image",
    site: "@mayankdigitallab",
    creator: "@mayankdigitallab",
    title: "What is MCP (Model Context Protocol)? Complete Guide 2026",
    description: "Learn how MCP lets AI connect to files, GitHub, Gmail, databases & 200+ tools. Setup guide, 20 use cases, code examples. For everyone from kids to developers.",
    images: ["https://mayankdigitallab.vercel.app/og-mcp-guide.png"]
  },
  other: {
    "article:author": "https://example.com/author",
    "article:section": "Technology",
    "article:tag": ["MCP", "Model Context Protocol", "AI Tools", "Claude", "Anthropic"],
    "wordCount": "4500",
    "inLanguage": "en-US"
  }
};

export default function MCPGuidePage() {
  const post = getBlogPostBySlug("what-is-mcp-model-context-protocol")!;
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "what-is-mcp-model-context-protocol.html"),
    "utf8"
  );
  return <BlogPostLayout post={post} html={html} />;
}

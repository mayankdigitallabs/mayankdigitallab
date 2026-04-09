import fs from "node:fs";
import path from "node:path";
import { getBlogPostBySlug } from "@/data/blogs";
import { BlogPostLayout } from "@/components/BlogPostLayout";

export default function WordpressShopifyFuturePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "wordpress-shopify-future-ai-2026.html"),
    "utf8"
  );
  const post = getBlogPostBySlug("wordpress-shopify-future-ai-2026")!;
  return <BlogPostLayout post={post} html={html} />;
}

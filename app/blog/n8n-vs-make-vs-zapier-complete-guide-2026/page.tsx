import fs from "node:fs";
import path from "node:path";
import { getBlogPostBySlug } from "@/data/blogs";
import { BlogPostLayout } from "@/components/BlogPostLayout";

export default function N8nVsMakeVsZapierGuidePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "n8n-vs-make-vs-zapier-complete-guide-2026.html"),
    "utf8"
  );
  const post = getBlogPostBySlug("n8n-vs-make-vs-zapier-complete-guide-2026")!;
  return <BlogPostLayout post={post} html={html} />;
}

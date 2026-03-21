import { getBlogPostBySlug } from "@/lib/data";
import { MarkdownContent } from "@/components/markdown-content";
import type { Metadata } from "next";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; slug: string }>;
}): Promise<Metadata> {
  const { country, slug } = await params;
  const post = await getBlogPostBySlug(country, slug);
  const path = `/${country}/blog/${slug}`;
  const title = metaTitleWithBrand(post?.seo_title ?? post?.title ?? "Blog Insight");
  const description = post?.seo_desc ?? post?.excerpt ?? "Blog post";
  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function BlogDetail({
  params,
}: {
  params: Promise<{ country: string; slug: string }>;
}) {
  const { country, slug } = await params;
  const post = await getBlogPostBySlug(country, slug);

  if (!post) {
    return (
      <section className="section-shell pt-14">
        <h1 className="text-3xl font-semibold">Post not found</h1>
      </section>
    );
  }

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold">{post.title}</h1>
      <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
      <div className="mt-8">
        <MarkdownContent content={post.content} />
      </div>
    </section>
  );
}

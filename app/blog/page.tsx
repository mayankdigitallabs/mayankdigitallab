import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { getAllBlogPosts, type BlogPost } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blog",
  description: "Mayank Digital Labs blog with practical content on AI automation, B2B sales systems, SEO, and conversion-driven web strategy.",
  alternates: {
    canonical: "/blog"
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: "Blog | Mayank Digital Labs",
    description: "Practical growth content on AI automation, B2B sales systems, SEO, and conversion-driven web strategy.",
    url: `${siteConfig.domain}/blog`,
    type: "website"
  }
};

export default function BlogPage() {
  const blogPosts = getAllBlogPosts();

  return (
    <section className="py-20 sm:py-24">
      <Container className="max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-heading text-4xl font-semibold text-ink-900">Mayank Digital Labs Blog</h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Practical growth content on AI automation, B2B sales systems, SEO, and conversion-driven web strategy.
          </p>
        </div>

        <div className="mt-12 grid gap-6 text-left">
          {blogPosts.map((post, index) => (
            <article key={post.slug} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
                {post.featured ? "Featured post" : index === 0 ? "Latest post" : "Blog post"}
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-ink-900">
                {post.title}
              </h2>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                {post.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })} · {post.readTime}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Read the post
                </Link>
              </div>
            </article>
          ))}

          {blogPosts.length === 0 && (
            <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Coming soon</p>
              <h2 className="mt-3 text-2xl font-semibold text-ink-900">
                More practical AI automation and B2B growth workflows
              </h2>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                More case-driven posts on automation, lead systems, and conversion strategy are coming soon. Subscribe to stay updated.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs uppercase tracking-[0.2em] text-slate-500">Coming soon</span>
                <span className="inline-flex rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700">
                  Stay tuned
                </span>
              </div>
            </article>
          )}
        </div>
      </Container>
    </section>
  );
}

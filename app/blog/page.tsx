import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { getAllBlogPosts, type BlogPost } from "@/data/blogs";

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

  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    url: `${siteConfig.domain}/blog`,
    name: "Mayank Digital Labs Blog",
    description:
      "Expert articles on AI automation, MCP integrations, B2B sales systems, SEO, and conversion-driven web strategy.",
    blogPost: blogPosts.map((post: BlogPost) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      url: `${siteConfig.domain}/blog/${post.slug}`,
      datePublished: post.date,
      author: {
        "@type": "Organization",
        name: "Mayank Digital Lab"
      }
    }))
  };

  return (
    <section className="py-20 sm:py-24" itemScope itemType="https://schema.org/Blog">
      <Container className="max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <div className="mx-auto max-w-3xl">
          <h1 className="font-heading text-4xl font-semibold text-ink-900">Mayank Digital Labs Blog</h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Practical growth content on AI automation, MCP integrations, B2B sales systems, SEO, and conversion-driven web strategy. Every new article appears here automatically.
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

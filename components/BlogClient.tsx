"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { type BlogPost } from "@/data/blogs";

interface BlogClientProps {
  initialBlogPosts: BlogPost[];
}

export function BlogClient({ initialBlogPosts }: BlogClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [sortOption, setSortOption] = useState<string>("Newest");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(initialBlogPosts.map((post) => post.category))).sort()],
    [initialBlogPosts]
  );
  const filteredPosts = useMemo(() => {
    const categoryFiltered =
      activeCategory === "All"
        ? initialBlogPosts
        : initialBlogPosts.filter((post) => post.category === activeCategory);

    const normalizedSearchTerm = searchTerm.trim().toLowerCase();
    if (!normalizedSearchTerm) {
      return categoryFiltered;
    }

    return categoryFiltered.filter(
      (post) =>
        post.title.toLowerCase().includes(normalizedSearchTerm) ||
        post.description.toLowerCase().includes(normalizedSearchTerm) ||
        post.category.toLowerCase().includes(normalizedSearchTerm)
    );
  }, [activeCategory, initialBlogPosts, searchTerm]);
  const sortedPosts = useMemo(() => {
    const posts = [...filteredPosts];
    if (sortOption === "Newest") {
      return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
    if (sortOption === "Oldest") {
      return posts.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }
    if (sortOption === "Featured") {
      return [
        ...posts.filter((post) => post.featured),
        ...posts.filter((post) => !post.featured)
      ];
    }
    return posts;
  }, [filteredPosts, sortOption]);
  const featuredPosts = filteredPosts.filter((post) => post.featured);
  const categoryStyles: Record<string, string> = {
    "MCP & AI": "bg-violet-100 text-violet-700",
    "B2B Automation": "bg-sky-100 text-sky-700",
    "AI Strategy": "bg-emerald-100 text-emerald-700",
    Growth: "bg-amber-100 text-amber-700",
    All: "bg-slate-100 text-slate-900"
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    url: `${siteConfig.domain}/blog`,
    name: "Mayank Digital Labs Blog",
    description:
      "Expert articles on AI automation, MCP integrations, B2B sales systems, SEO, and conversion-driven web strategy.",
    blogPost: initialBlogPosts.map((post: BlogPost) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      articleSection: post.category,
      url: `${siteConfig.domain}/blog/${post.slug}`,
      datePublished: post.date,
      author: {
        "@type": "Organization",
        name: "Mayank Digital Lab"
      }
    }))
  };

  return (
    <section className="bg-slate-950/5 py-20 sm:py-24" itemScope itemType="https://schema.org/Blog">
      <Container className="space-y-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />

        <div className="rounded-[2rem] border border-slate-200/80 bg-white/95 p-8 shadow-2xl shadow-slate-900/5 backdrop-blur-xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.8fr_1fr] lg:items-center">
            <div className="space-y-6">
              <p className="inline-flex rounded-full bg-ink-900/95 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-sm">
                Blog hub
              </p>
              <div>
                <h1 className="font-heading text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                  Mayank Digital Labs Blog
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                  Discover action-oriented articles on AI automation, MCP integrations, B2B growth systems, SEO, and conversion-driven web strategy. Designed to attract visitors and turn them into leads.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Articles</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-950">{initialBlogPosts.length}</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Categories</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-950">{Math.max(categories.length - 1, 0)}</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 text-white shadow-xl shadow-slate-900/10">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Featured insight</p>
              <div className="mt-5 space-y-5">
                {featuredPosts.length > 0 ? (
                  featuredPosts.map((post) => (
                    <div key={post.slug} className="rounded-3xl bg-white/10 p-5 shadow-lg shadow-slate-950/20">
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-300">{post.category}</p>
                      <h2 className="mt-3 text-xl font-semibold text-white">{post.title}</h2>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{post.description}</p>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="mt-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                      >
                        Read featured article
                      </Link>
                    </div>
                  ))
                ) : (
                  <div className="rounded-3xl bg-white/10 p-5 shadow-lg shadow-slate-950/20">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-300">Top article</p>
                    <h2 className="mt-3 text-xl font-semibold text-white">Browse our most valuable growth content</h2>
                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      You can filter by category or search to find the posts that matter most to your business.
                    </p>
                    <div className="mt-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                      {initialBlogPosts.length} posts ready
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[2.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-900/5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Latest posts</p>
                  <h2 className="mt-2 text-3xl font-semibold text-slate-950">Read what your buyers need to know</h2>
                </div>
                <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                  {sortedPosts.length} posts shown
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <label className="relative w-full max-w-xl">
                    <span className="sr-only">Search blog posts</span>
                    <input
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                      placeholder="Search AI, automation, growth..."
                      className="w-full rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-ink-900 focus:ring-2 focus:ring-ink-100"
                    />
                  </label>

                  <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm">
                    <span className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Sort</span>
                    <select
                      value={sortOption}
                      onChange={(event) => setSortOption(event.target.value)}
                      className="rounded-full border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none transition focus:border-ink-900"
                    >
                      <option value="Newest">Newest</option>
                      <option value="Oldest">Oldest</option>
                      <option value="Featured">Featured</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={
                        `rounded-full border px-4 py-2 text-sm font-semibold transition ${
                          activeCategory === category
                            ? "border-ink-900 bg-ink-900 text-white shadow-sm"
                            : "border-slate-300 bg-white text-slate-600 hover:border-slate-900 hover:text-slate-900"
                        }`
                      }
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-6">
              {sortedPosts.map((post) => (
                <article key={post.slug} className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg shadow-slate-900/5 transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl">
                  <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-6 text-white">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] ${categoryStyles[post.category] ?? 'bg-slate-800 text-white'}`}>
                        {post.category}
                      </span>
                      <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.25em] text-slate-200">
                        {post.featured ? 'Featured' : 'Article'}
                      </span>
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold leading-tight text-white">{post.title}</h3>
                    <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">{post.description}</p>
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
                      <span>{new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center justify-center rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                      >
                        Read the post
                      </Link>
                      <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs uppercase tracking-[0.2em] text-slate-500">
                        {post.category}
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              {sortedPosts.length === 0 && (
                <div className="rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">No posts found</p>
                  <p className="mt-4 text-base leading-7">
                    There are no blog posts in this category yet. Try another category or view all posts.
                  </p>
                </div>
              )}
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-900/5">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Categories</p>
              <div className="mt-5 grid gap-3">
                {categories.filter((category) => category !== "All").map((category) => (
                  <div key={category} className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <span className="text-sm font-medium text-slate-900">{category}</span>
                    <span className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                      {initialBlogPosts.filter((post) => post.category === category).length}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 shadow-lg shadow-slate-900/5">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">Most popular</p>
              <div className="mt-5 space-y-4">
                {initialBlogPosts
                  .filter((post) => post.featured)
                  .slice(0, 3)
                  .map((post) => (
                    <div key={post.slug} className="rounded-xl bg-white/80 p-4 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.25em] text-emerald-600">{post.category}</p>
                      <h3 className="mt-2 text-sm font-semibold text-slate-900 leading-tight">{post.title}</h3>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="mt-3 inline-flex text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                      >
                        Read now →
                      </Link>
                    </div>
                  ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200/80 bg-ink-900 p-6 text-white shadow-lg shadow-slate-950/10">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Stay updated</p>
              <p className="mt-3 text-sm leading-6 text-slate-200">
                Get the latest AI automation insights and growth strategies delivered to your inbox.
              </p>
              <div className="mt-5 space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-slate-300 outline-none transition focus:border-white/40"
                />
                <button
                  type="button"
                  className="w-full rounded-full bg-white px-4 py-3 text-sm font-semibold text-ink-900 transition hover:bg-slate-100"
                >
                  Subscribe to updates
                </button>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                No spam, unsubscribe anytime.
              </p>
            </div>

            <div className="rounded-[2rem] border border-slate-200/80 bg-slate-950 p-6 text-white shadow-lg shadow-slate-950/10">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">What you'll learn</p>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-200">
                <li className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Proven systems for AI-led B2B lead generation.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-sky-400" />
                  Practical MCP use cases and automation blueprints.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-violet-400" />
                  SEO, conversion, and growth workflows that convert.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

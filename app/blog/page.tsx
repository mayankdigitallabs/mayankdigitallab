import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { defaultOgImage, siteConfig } from "@/data/site";
import { PageBanner, BannerContactRight, BannerStatsRight } from "@/components/ui/PageBanner";
import { getAllBlogPosts } from "@/data/blogs";
import { BlogClient } from "@/components/BlogClient";

export const metadata: Metadata = {
  title: "Digital Marketing Blog 2026",
  description:
    "Expert guides on SEO, AI automation, n8n, MCP integrations, Google Ads, and digital marketing for businesses worldwide. Practical advice published daily.",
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
    images: [defaultOgImage],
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

// BlogClient renders client-side only, so this server-rendered archive is what gives
// crawlers a plain link to every published post (including city guides hidden from the grid).
function groupForArchive(posts: ReturnType<typeof getAllBlogPosts>) {
  const groups = new Map<string, typeof posts>();
  for (const post of posts) {
    const key = post.showInListing === false ? "City Guides" : post.category;
    groups.set(key, [...(groups.get(key) ?? []), post]);
  }
  return [...groups.entries()]
    .map(([name, items]) => ({ name, items: [...items].sort((a, b) => a.title.localeCompare(b.title)) }))
    .sort((a, b) => b.items.length - a.items.length);
}

export default function BlogPage() {
  const allPosts = getAllBlogPosts();
  const blogPosts = allPosts.filter(p => p.showInListing !== false);
  const archiveGroups = groupForArchive(allPosts);

  return (
    <>
      <PageBanner
        image="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Digital marketing and AI blog - SEO content creation"
        label="BLOG"
        heading={
          <>
            Digital Marketing<br />
            &amp; <span style={{ color: "#d4820a" }}>AI Blog</span>
            <br />
            2026
          </>
        }
        subtitle="Practical guides on SEO, Google Ads, AI automation, n8n workflows, MCP integrations, and website development - written for Indian businesses and global teams."
        right={
          <BannerStatsRight stats={[
            { value: "200+", label: "Expert Articles Published" },
            { value: "Weekly", label: "New Content Added" },
            { value: "5+", label: "Core Topic Areas" },
            { value: "Free", label: "All Content to Read" },
          ]} />
        }
      />

      <Suspense fallback={null}>
        <BlogClient initialBlogPosts={blogPosts} />
      </Suspense>

      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-[11px] font-mono uppercase tracking-widest mb-3" style={{ color: "#8a5209" }}>
            Article Archive
          </p>
          <h2 className="font-heading text-2xl font-semibold text-ink-900 sm:text-3xl">
            All {allPosts.length} articles by topic
          </h2>
          <div className="mt-6 space-y-3">
            {archiveGroups.map((group) => (
              <details key={group.name} className="rounded-2xl border border-slate-200 bg-white px-5 py-4">
                <summary className="cursor-pointer text-base font-semibold text-ink-900">
                  {group.name} <span className="font-normal text-slate-500">({group.items.length})</span>
                </summary>
                <ul className="mt-4 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((post) => (
                    <li key={post.slug}>
                      <Link href={`/blog/${post.slug}`} className="text-slate-700 hover:text-brand-700 hover:underline">
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#1a1208" }} className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-[11px] font-mono uppercase tracking-widest mb-4" style={{ color: "#d4820a" }}>
            About This Blog
          </p>
          <h2 className="font-heading text-2xl font-semibold sm:text-3xl mb-4" style={{ color: "#faf6ee" }}>
            What you will find in this blog
          </h2>

          {/* Category chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            {["SEO & Content", "Google & Meta Ads", "AI & Automation", "Website Development", "CRM & Zoho"].map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-3 py-1 rounded-full"
                style={{ background: "rgba(212,130,10,0.15)", border: "1px solid rgba(212,130,10,0.35)", color: "#f5c97a" }}
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="text-sm leading-relaxed sm:text-base" style={{ color: "#b5a89a" }}>
            Mayank Digital Labs publishes expert content across five core areas. Our SEO guides cover
            on-page optimisation, technical audits, local SEO for Indian cities, and keyword research
            strategies that drive qualified traffic. Our Google Ads and Meta Ads articles break down
            campaign structures, bidding strategies, and ROI tracking for small and mid-size businesses.
          </p>
          <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: "#b5a89a" }}>
            Our AI and automation section covers tools like Claude, ChatGPT, n8n, and Make - with
            step-by-step workflows you can deploy without a developer. We also publish deep dives into
            MCP integrations, CRM automation with Zoho and Salesforce, and WhatsApp chatbot setups for
            Indian businesses. Website development guides focus on Next.js, WordPress, Shopify, and
            performance optimisation.
          </p>
          <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: "#b5a89a" }}>
            Whether you are a founder running your first Google Ads campaign, a developer exploring AI
            tools, or a marketer trying to rank on the first page of Google - you will find practical,
            no-fluff content here that you can act on today.
          </p>
        </div>
      </section>
    </>
  );
}

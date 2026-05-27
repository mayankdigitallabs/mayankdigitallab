import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/data/site";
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

  return (
    <>
      <section className="bg-ink-900 pb-14 pt-20 text-white sm:pt-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_420px]">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">
                Blog
              </p>
              <h1 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
                Digital Marketing &amp; AI Blog 2026
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Practical guides on SEO, Google Ads, AI automation, n8n workflows, MCP integrations, and
                website development - written for Indian businesses and global teams. Every article is
                researched, actionable, and updated regularly to reflect the latest platforms and tools.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {["SEO", "Google Ads", "AI Automation", "n8n", "MCP", "Website Development", "Content Marketing", "Social Media"].map(tag => (
                  <span key={tag} className="rounded-full border border-brand-400/30 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative hidden h-80 overflow-hidden rounded-2xl lg:block">
              <Image
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80"
                alt="Digital marketing and AI blog - content creation and SEO strategies"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <BlogClient initialBlogPosts={blogPosts} />

      <section className="bg-mist-100 py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-semibold text-ink-900 sm:text-3xl">
            What you will find in this blog
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Mayank Digital Labs publishes expert content across five core areas. Our SEO guides cover
            on-page optimisation, technical audits, local SEO for Indian cities, and keyword research
            strategies that drive qualified traffic. Our Google Ads and Meta Ads articles break down
            campaign structures, bidding strategies, and ROI tracking for small and mid-size businesses.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Our AI and automation section covers tools like Claude, ChatGPT, n8n, and Make — with
            step-by-step workflows you can deploy without a developer. We also publish deep dives into
            MCP integrations, CRM automation with Zoho and Salesforce, and WhatsApp chatbot setups for
            Indian businesses. Website development guides focus on Next.js, WordPress, Shopify, and
            performance optimisation.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Whether you are a founder running your first Google Ads campaign, a developer exploring AI
            tools, or a marketer trying to rank on the first page of Google — you will find practical,
            no-fluff content here that you can act on today.
          </p>
        </div>
      </section>
    </>
  );
}

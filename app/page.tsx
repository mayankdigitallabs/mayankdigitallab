import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Rocket,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Zap,
  Award,
  Clock,
  Globe,
} from "lucide-react";
import { HomeBannerSlider } from "@/components/HomeBannerSlider";
import { ClientLogoStrip } from "@/components/ClientLogoStrip";
import { EcommerceEcosystemSection } from "@/components/EcommerceEcosystemSection";
import { GrowthEngineDiagram } from "@/components/GrowthEngineDiagram";
import { HomePricingSection } from "@/components/HomePricingSection";
import { InstagramCarousel } from "@/components/InstagramCarousel";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { FAQAccordion } from "@/components/FAQAccordion";
import { LeadForm } from "@/components/forms/LeadForm";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Container } from "@/components/ui/Container";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeFaqs } from "@/data/faqs";
import { homeAiAutomationPlans, homePricingSummary } from "@/data/home";
import { projects } from "@/data/projects";
import { internalLinkGroups, seoKeywords } from "@/data/seo";
import { highlightCards, services } from "@/data/services";
import { getAllBlogPosts } from "@/data/blogs";
import { siteConfig } from "@/data/site";
import { getInstagramPosts } from "@/lib/instagram";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in India | SEO, Ads, Web & AI",
  description:
    "Digital marketing agency in India for SEO, Google Ads, web development and AI automation. Gurgaon (Gurugram) team serving businesses across India and abroad.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Digital Marketing Agency in India | SEO, Ads, Web & AI",
    description:
      "Digital marketing agency in India with NCR focus (Gurugram, Noida, Delhi). SEO, Google Ads, Meta Ads, website development, and AI automation services.",
    url: siteConfig.domain,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Mayank Digital Labs: Digital Marketing Agency in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in India | SEO, Ads, Web & AI",
    description:
      "SEO, Google Ads, Meta Ads, websites, and AI automation for businesses across India with strong NCR execution.",
    images: ["/opengraph-image"],
    creator: "@mayankdigitallabs",
  },
};

/* ── Results numbers (real client outcomes) ── */
const resultCards = [
  {
    icon: TrendingUp,
    metric: "+250%",
    label: "Organic traffic lift",
    detail: "Average SEO uplift across 12 clients in the first 90 days.",
  },
  {
    icon: Target,
    metric: "+180%",
    label: "Qualified leads",
    detail: "Average monthly lead volume increase after campaign launch.",
  },
  {
    icon: Zap,
    metric: "-40%",
    label: "Cost per acquisition",
    detail: "Typical CAC reduction from combining ads + landing-page CRO.",
  },
];

/* ── Trust strip bullets ── */
const trustPoints = [
  { icon: Globe, text: "Serving 12+ countries" },
  { icon: Users, text: "40+ happy clients" },
  { icon: Award, text: "7 years of experience" },
  { icon: Clock, text: "24-hour response time" },
];

/* ── Highlight card designs ── */
const highlightDesigns = [
  {
    icon: BarChart3,
    label: "ROI Focus",
    metric: "Metrics-first execution",
    card: "from-brand-100/70 via-white to-amber-50/80",
    iconWrap: "from-brand-500 to-brand-600",
    glow: "bg-brand-300/45",
  },
  {
    icon: Target,
    label: "Conversion First",
    metric: "Funnels engineered to convert",
    card: "from-orange-100/70 via-white to-brand-50/70",
    iconWrap: "from-orange-500 to-brand-600",
    glow: "bg-orange-300/45",
  },
  {
    icon: ShieldCheck,
    label: "Clarity & Trust",
    metric: "Transparent reporting cadence",
    card: "from-amber-100/60 via-white to-brand-50/70",
    iconWrap: "from-amber-500 to-brand-500",
    glow: "bg-amber-300/45",
  },
  {
    icon: Rocket,
    label: "Growth Partner",
    metric: "Built for global growth teams",
    card: "from-brand-100/70 via-white to-amber-50/70",
    iconWrap: "from-brand-500 to-amber-500",
    glow: "bg-brand-300/45",
  },
];


const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};


const homeWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteConfig.domain}/#webpage`,
  url: siteConfig.domain,
  name: "Digital Marketing Agency in India | SEO, Ads, AI Automation: Mayank Digital Labs",
  description:
    "Mayank Digital Labs is a digital marketing agency serving businesses across India with SEO, Google Ads, Meta Ads, website development, and AI automation. 40+ clients. 4.9★ rated.",
  isPartOf: { "@id": `${siteConfig.domain}/#website` },
  about: { "@id": `${siteConfig.domain}/#organization` },
  inLanguage: "en",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain }
    ]
  },
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2"]
  }
};

const homeOfferCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Growth and AI Agent Automation Services",
  serviceType: "Website development, performance marketing, and AI automation",
  provider: {
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.domain,
  },
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Growth and AI service packages",
    itemListElement: [
      ...homePricingSummary.map((plan) => plan.name),
      ...homeAiAutomationPlans.map((plan) => plan.name),
    ].map((name, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
    })),
  },
};


export default async function HomePage() {
  const latestBlogs = getAllBlogPosts()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);
  const instagramPosts = await getInstagramPosts(8);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeOfferCatalogSchema) }}
      />

      {/* ═══════════════════════════════════════════════════════════
          HERO: full-bleed banner slider (PageBanner style)
         ═══════════════════════════════════════════════════════════ */}
      <HomeBannerSlider />

      {/* ═══════════════════════════════════════════════════════════
          TRUST STRIP: instant credibility under hero
         ═══════════════════════════════════════════════════════════ */}
      <section className="border-b border-slate-200 bg-white py-6">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-slate-600">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Trusted by growing businesses
            </p>
            {trustPoints.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-brand-600" />
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          RESULTS + SCALE: unified proof section
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-[#0d1633] to-ink-900 py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-brand-500/10 to-transparent" />
        <div className="pointer-events-none absolute -right-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-brand-600/10 blur-[120px]" />
        <Container className="relative">

          {/* Header */}
          <div className="mb-12 max-w-3xl">
            <div className="mb-4 flex items-center gap-3.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: "#d4820a" }}>
                Real Results
              </span>
              <div className="h-px w-11" style={{ background: "#d4820a" }} />
            </div>
            <h2 className="font-heading text-5xl font-bold text-white sm:text-6xl">
              Numbers that <span style={{ color: "#d4820a" }}>actually move the business</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Average outcomes across clients in SEO, paid ads, and conversion optimization.
            </p>
          </div>

          {/* Result cards */}
          <div className="grid gap-6 md:grid-cols-3">
            {resultCards.map(({ icon: Icon, metric, label, detail }) => (
              <div
                key={label}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/8"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-600/25">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="mt-6 font-heading text-5xl font-bold bg-gradient-to-br from-brand-300 to-brand-500 bg-clip-text text-transparent sm:text-6xl">
                  {metric}
                </div>
                <div className="mt-2 text-lg font-semibold text-white">{label}</div>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{detail}</p>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="my-14 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          {/* Scale with confidence strip */}
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h3 className="font-heading text-2xl font-bold leading-snug sm:text-3xl">
                <span className="text-white">Scale with confidence.</span>{" "}
                <span className="text-slate-400">Handle every lead, campaign, and workflow with consistent speed and reliability, even during peak growth periods.</span>
              </h3>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: "150+", label: "Projects delivered worldwide", color: "from-amber-400 to-orange-500" },
                { value: "40+",  label: "Happy clients across 12 countries", color: "from-brand-400 to-violet-500" },
                { value: "4.9★", label: "Average client rating", color: "from-brand-300 to-cyan-400" },
              ].map((s) => (
                <div key={s.label}>
                  <p className={`font-heading text-4xl font-bold bg-gradient-to-br ${s.color} bg-clip-text text-transparent sm:text-5xl`}>
                    {s.value}
                  </p>
                  <p className="mt-2 text-sm leading-snug text-slate-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          GROWTH ENGINE DIAGRAM: Stripe-style connected services
         ═══════════════════════════════════════════════════════════ */}
      <GrowthEngineDiagram />

      {/* ═══════════════════════════════════════════════════════════
          WHY US
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-20">
        <Container className="relative">
          <SectionHeading
            eyebrow="Why Mayank Digital Labs"
            title={<>Built for results, <span style={{ color: "#d4820a" }}>not vanity metrics</span></>}
            description="Every engagement is designed to move business outcomes: quality leads, stronger conversion rates, and profitable growth."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {highlightCards.map((item, index) => {
              const design = highlightDesigns[index % highlightDesigns.length];
              const Icon = design.icon;

              return (
                <article
                  key={item.title}
                  className={`group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br ${design.card} p-6 shadow-[0_12px_30px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(31,45,88,0.18)]`}
                >
                  <div className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-3xl ${design.glow}`} />
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600" />

                  <div className="relative">
                    <p className="mb-4 inline-flex rounded-full border border-white/60 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-700">
                      {design.label}
                    </p>
                    <div className="mb-5 flex items-center gap-4">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${design.iconWrap}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <p className="text-xs font-semibold uppercase tracking-[0.11em] text-slate-500">
                        {design.metric}
                      </p>
                    </div>
                    <h3 className="text-xl font-semibold leading-snug text-ink-900">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SERVICES
         ═══════════════════════════════════════════════════════════ */}
      <section className="bg-gradient-to-br from-ink-900 via-[#0d1633] to-ink-900 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title={<>Full-stack digital <span style={{ color: "#d4820a" }}>growth services</span></>}
            description="Choose individual services or combine them into one growth engine tailored to your business goals."
            dark
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink-900 transition hover:bg-brand-600 hover:text-white"
            >
              Explore All Services
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          PRICING: tabs + cards (same UI as /pricing page)
         ═══════════════════════════════════════════════════════════ */}
      <HomePricingSection />

      {/* ═══════════════════════════════════════════════════════════
          AI AGENT AUTOMATION
         ═══════════════════════════════════════════════════════════ */}
      <section id="ai-agent-automation" className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-[#0b1f47] to-[#06101e] py-16 sm:py-20">
        <div className="pointer-events-none absolute -left-16 top-10 h-60 w-60 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />

        <Container className="relative">
          <p className="mb-4 inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">
            AI Agent Automation
          </p>
          <h2 className="font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Modern AI Agent Packages for sales, support, and operations
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Benchmark-aligned with current agency pricing ranges in 2026. Build AI agents that qualify leads,
            automate follow-ups, sync CRM workflows, and improve team response speed.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                label: "AI Agent Automation Services",
                href: "/ai-agent-automation-services",
                description: "Full AI service scope, deliverables, and implementation steps.",
              },
              {
                label: "AI Chatbot + CRM Automation",
                href: "/ai-chatbot-crm-automation",
                description: "Chatbot workflows connected to CRM pipeline automation.",
              },
              {
                label: "AI Lead Follow-Up Automation",
                href: "/ai-lead-qualification-follow-up-automation",
                description: "Lead scoring, nurture sequences, and conversion-focused follow-ups.",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:border-brand-300/50 hover:bg-white/10"
              >
                <p className="text-sm font-semibold text-white">{item.label}</p>
                <p className="mt-1 text-sm text-slate-400">{item.description}</p>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
            <p className="text-sm text-slate-300">
              Need a custom AI scope? We will map stack, integrations, and QA model before final pricing.
            </p>
            <PrimaryLink href="/pricing?category=ai-agent-automation">View Full AI Pricing</PrimaryLink>
          </div>
        </Container>
      </section>

      <EcommerceEcosystemSection />

      {/* ═══════════════════════════════════════════════════════════
          PORTFOLIO
         ═══════════════════════════════════════════════════════════ */}
      <section id="portfolio-teaser" className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Featured Projects"
            title={<>Campaigns and websites that <span style={{ color: "#d4820a" }}>generated measurable growth</span></>}
            description="A snapshot of projects across real estate, e-commerce, coaching, and local service businesses."
            action={
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
              >
                View All Projects <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.slice(0, 6).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          LATEST BLOG: internal linking boost + SEO dwell time
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-[#0d1633] to-ink-900 py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-brand-500/10 to-transparent" />
        <Container className="relative">
          <SectionHeading
            eyebrow="From the Blog"
            title={<>Latest insights on <span style={{ color: "#d4820a" }}>SEO, AI & marketing</span></>}
            description="Practical guides, tool reviews, and playbooks from our team: updated every week."
            dark
            action={
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition hover:text-brand-200"
              >
                View All Posts <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="grid gap-6 md:grid-cols-3">
            {latestBlogs.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-600/10"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600 opacity-0 transition group-hover:opacity-100" />
                <div className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-700">
                  {post.category}
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold leading-snug text-ink-900 group-hover:text-brand-700">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">
                  {post.description}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
                  <span>{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
                  <span>{post.readTime}</span>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                  {post.title}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CLIENT LOGO STRIP: industry proof just before testimonials
         ═══════════════════════════════════════════════════════════ */}
      <ClientLogoStrip />

      {/* ═══════════════════════════════════════════════════════════
          TESTIMONIALS
         ═══════════════════════════════════════════════════════════ */}
      <section id="testimonials" className="relative overflow-hidden bg-ink-900 py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-500/10 via-transparent to-transparent" />
        <div className="pointer-events-none absolute left-12 top-12 h-52 w-52 rounded-full bg-brand-500/20 blur-3xl" />
        <Container className="relative">
          <SectionHeading
            eyebrow="Testimonials"
            title={<>Trusted by founders <span style={{ color: "#d4820a" }}>and growth teams</span></>}
            description="Real feedback from clients who scaled leads, conversions, and revenue with Mayank Digital Labs."
            dark
          />
          <TestimonialsSlider />
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          LEAD FORM
         ═══════════════════════════════════════════════════════════ */}
      <section id="lead-form" className="bg-white py-16 sm:py-20">
        <Container className="grid gap-10 xl:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SectionHeading
              eyebrow="Book Consultation"
              title={<>Get your free <span style={{ color: "#d4820a" }}>growth plan</span></>}
              description="Tell us your business goals and current challenges. We will send a practical growth roadmap with channel priorities."
            />
            <LeadForm />
          </div>
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-soft sm:p-8">
              <h3 className="font-heading text-2xl font-semibold text-ink-900">What happens next?</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">1</span>
                  <span>We review your website, market, and current funnel.</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">2</span>
                  <span>You receive a custom strategy with channel priorities.</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">3</span>
                  <span>We align scope, timeline, and next milestones.</span>
                </li>
              </ul>
            </div>
            <Image
              src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1200&q=80"
              alt="Growth strategy discussion"
              width={1200}
              height={900}
              sizes="(max-width: 1280px) 100vw, 40vw"
              quality={72}
              className="h-auto w-full rounded-3xl border border-slate-200 object-cover shadow-sm"
            />
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          NEWSLETTER
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-ink-900 py-16 sm:py-20">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=70"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-10"
            quality={60}
            aria-hidden
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ink-900/95 via-[#0d1633]/90 to-ink-900/95" />
        <Container className="relative space-y-6">
          <SectionHeading
            eyebrow="Newsletter"
            title={<>Growth tips <span style={{ color: "#d4820a" }}>delivered every week</span></>}
            description="Join founders and marketers receiving practical SEO insights, ad strategy updates, and conversion optimization playbooks."
            dark
          />
          <NewsletterForm />
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FIXED-PRICE SERVICES CTA
         ═══════════════════════════════════════════════════════════ */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Fixed-Price Services"
            title={<>Get a clear answer. <span style={{ color: "#8a5209" }}>Pay a fixed price.</span></>}
            description="No retainers, no vague quotes. Pick a service, pay online, get a concrete deliverable."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              {
                name: "Strategy Call",
                price: "₹499",
                desc: "30-min 1:1 call with Mayank. Honest plan for your business. ₹499 adjusted against project cost if you hire.",
                tag: "Most Popular",
              },
              {
                name: "SEO Audit Report",
                price: "₹1,999",
                desc: "Full on-page + technical SEO analysis, keyword gaps, competitor comparison. PDF in 48 hours.",
                tag: null,
              },
              {
                name: "Ads Audit",
                price: "₹2,499",
                desc: "Wasted spend analysis, quality score review, targeting gaps. Google or Meta. PDF in 48 hours.",
                tag: null,
              },
            ].map((item, i) => (
              <Link
                key={item.name}
                href="/audits"
                className={`group relative flex flex-col rounded-2xl border border-slate-200 p-7 shadow-sm transition hover:border-brand-400 hover:shadow-md ${
                  i === 0
                    ? "bg-gradient-to-br from-orange-50 via-amber-50/60 to-white"
                    : i === 1
                    ? "bg-gradient-to-br from-sky-50 via-blue-50/60 to-white"
                    : "bg-gradient-to-br from-violet-50 via-purple-50/60 to-white"
                }`}
              >
                {item.tag && (
                  <span className="mb-3 inline-block self-start rounded-full bg-brand-600 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-white">
                    {item.tag}
                  </span>
                )}
                <p className="mb-1 font-semibold text-slate-900">{item.name}</p>
                <p className="mb-3 font-mono text-2xl font-bold text-brand-600">{item.price}</p>
                <p className="flex-1 text-sm leading-relaxed text-slate-500">{item.desc}</p>
                <span className="mt-5 text-sm font-semibold text-brand-600 transition group-hover:underline">
                  Pay & get started →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FAQ
         ═══════════════════════════════════════════════════════════ */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title={<>Questions before <span style={{ color: "#d4820a" }}>getting started?</span></>}
            description="Quick answers about timelines, pricing, contracts, and communication."
          />
          <FAQAccordion items={homeFaqs} />
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          PRIORITY LOCATION PAGES: Top 5 cities
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-[#0d1633] to-ink-900 py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-brand-500/10 to-transparent" />
        <Container className="relative">
          <SectionHeading
            eyebrow="Delhi NCR Coverage"
            title={<>Digital marketing agency <span style={{ color: "#d4820a" }}>across Delhi NCR</span></>}
            description="Based in Gurugram, we serve growing businesses across Delhi NCR with SEO, Google Ads, web development, and AI automation. Local knowledge, measurable results."
            dark
          />
          {/* Featured Gurugram service tiles — sitelink boost for high-priority commercial pages */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <Link
              href="/seo-agency-gurugram"
              className="group flex items-start gap-4 rounded-2xl border border-brand-400/40 bg-brand-500/10 p-5 transition hover:border-brand-300 hover:bg-brand-500/15"
            >
              <div className="flex-1">
                <p className="font-heading text-lg font-semibold text-white group-hover:text-brand-200">SEO Agency in Gurugram</p>
                <p className="mt-1 text-sm text-slate-300">Technical, on-page and off-page SEO for Gurugram businesses. Rank for high-intent local searches.</p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-brand-300 transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/google-ads-agency-gurugram"
              className="group flex items-start gap-4 rounded-2xl border border-brand-400/40 bg-brand-500/10 p-5 transition hover:border-brand-300 hover:bg-brand-500/15"
            >
              <div className="flex-1">
                <p className="font-heading text-lg font-semibold text-white group-hover:text-brand-200">Google Ads Agency in Gurugram</p>
                <p className="mt-1 text-sm text-slate-300">Search + Performance Max campaigns built for lower CPL and predictable lead flow.</p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-brand-300 transition group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {[
              { city: "Gurugram", href: "/digital-marketing-agency-gurugram", desc: "Our home base. SEO, ads and AI for Gurugram businesses." },
              { city: "Delhi", href: "/digital-marketing-delhi", desc: "Full-service digital marketing across the capital." },
              { city: "Noida", href: "/digital-marketing-noida", desc: "IT corridor startups, BPOs and e-commerce brands." },
              { city: "Faridabad", href: "/digital-marketing-faridabad", desc: "Manufacturing firms and local retail businesses." },
              { city: "Greater Noida", href: "/digital-marketing-greater-noida", desc: "Smart city growth corridor and tech companies." },
              { city: "Ghaziabad", href: "/digital-marketing-ghaziabad", desc: "Industrial units, traders and growing local brands." },
              { city: "Dwarka", href: "/digital-marketing-dwarka", desc: "Sub-city businesses, education and healthcare providers." },
              { city: "Rohini", href: "/digital-marketing-rohini", desc: "North Delhi retail, healthcare and local service businesses." },
              { city: "Saket", href: "/digital-marketing-saket", desc: "South Delhi retail, hospitality and professional services." },
              { city: "Indirapuram", href: "/digital-marketing-indirapuram", desc: "Ghaziabad's residential and commercial growth corridor." },
              { city: "Lajpat Nagar", href: "/digital-marketing-lajpat-nagar", desc: "South Delhi's dense retail and wholesale market hub." },
            ].map((item) => (
              <Link
                key={item.city}
                href={item.href}
                className="group flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-brand-300/60 hover:bg-white/10"
              >
                <span className="font-heading text-base font-semibold text-white group-hover:text-brand-200">{item.city}</span>
                <span className="text-xs leading-relaxed text-slate-400">{item.desc}</span>
                <ArrowRight className="mt-auto h-3.5 w-3.5 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-brand-300" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          INTERNAL LINKS (compact, merged from old SEO Navigation)
         ═══════════════════════════════════════════════════════════ */}
      <section className="bg-slate-50 py-14 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="Explore More"
            title={<>Discover our core <span style={{ color: "#8a5209" }}>growth paths</span></>}
            description="Quick links to commercial pages, pricing guides, and location-specific services."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {internalLinkGroups.home.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
              >
                <div>
                  <p className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{item.label}</p>
                  <p className="mt-1 text-xs text-slate-600">{item.description}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          INSTAGRAM CAROUSEL: latest posts, click to expand in lightbox
          HIDDEN 2026-06-30 - uncomment the line below to restore.
          Import + data fetch (getInstagramPosts) kept intact above.
         ═══════════════════════════════════════════════════════════ */}
      {/* <InstagramCarousel posts={instagramPosts} /> */}
    </div>
  );
}

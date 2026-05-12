import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Zap,
  Award,
  Clock,
  Globe,
} from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import { ClientLogoStrip } from "@/components/ClientLogoStrip";
import { GrowthEngineDiagram } from "@/components/GrowthEngineDiagram";
import { ScaleWithConfidence } from "@/components/ScaleWithConfidence";
import { ServiceCard } from "@/components/ServiceCard";
import { PricingCard } from "@/components/PricingCard";
import { ProjectCard } from "@/components/ProjectCard";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { FAQAccordion } from "@/components/FAQAccordion";
import { LeadForm } from "@/components/forms/LeadForm";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { CurrencyToggle } from "@/components/currency/CurrencyToggle";
import { PriceText } from "@/components/currency/PriceText";
import { Container } from "@/components/ui/Container";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeFaqs } from "@/data/faqs";
import { homeAiAutomationPlans, homePricingSummary } from "@/data/home";
import { pricingSections } from "@/data/pricing";
import { projects } from "@/data/projects";
import { internalLinkGroups, seoKeywords } from "@/data/seo";
import { locations, locationServices } from "@/data/location-pages";
import { highlightCards, services } from "@/data/services";
import { getAllBlogPosts } from "@/data/blogs";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in India | SEO, Google Ads, Web & AI",
  description:
    "Digital marketing agency in India for SEO, Google Ads, website development, and AI automation. Gurugram-based team serving businesses across India and worldwide.",
  alternates: { canonical: "/" },
  keywords: [...seoKeywords.home],
  openGraph: {
    title: "Digital Marketing Agency in India | SEO, Ads, Web & AI",
    description:
      "Digital marketing agency in India with NCR focus (Gurugram, Noida, Delhi). SEO, Google Ads, Meta Ads, website development, and AI automation services.",
    url: siteConfig.domain,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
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
    images: ["/og-image.png"],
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

const aiPlanDesigns = [
  {
    icon: Bot,
    surface: "from-slate-900 via-[#0b1f47] to-[#12255f]",
    ring: "ring-brand-300/40",
    iconWrap: "from-brand-500 to-blue-500",
  },
  {
    icon: Workflow,
    surface: "from-slate-900 via-[#16234a] to-[#23356a]",
    ring: "ring-cyan-300/45",
    iconWrap: "from-cyan-500 to-blue-500",
  },
  {
    icon: Sparkles,
    surface: "from-slate-900 via-[#231f51] to-[#2e2b73]",
    ring: "ring-violet-300/45",
    iconWrap: "from-violet-500 to-brand-500",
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

/* ── AggregateRating schema (enables star ratings in Google SERPs) ── */
const homeOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.brandName,
  url: siteConfig.domain,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "40",
    bestRating: "5",
    worstRating: "1",
  },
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

const designPricingSections = pricingSections.filter(
  (section) => section.id === "graphic-design" || section.id === "ui-ux-design"
);

export default function HomePage() {
  const latestBlogs = getAllBlogPosts()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeOrganizationSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeOfferCatalogSchema) }}
      />

      {/* ═══════════════════════════════════════════════════════════
          HERO: upgraded with gradient blobs, gradient text, stats
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-ink-900 to-[#1a1208] text-white">
        <div className="absolute inset-0 bg-hero-grid opacity-60" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-600/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-brand-400/15 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,130,10,0.15),transparent_60%)]" />

        <Container className="relative grid gap-12 pb-20 pt-20 lg:grid-cols-2 lg:items-center lg:pb-24 lg:pt-24">
          <div>
            {/* Rating + location badge */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">
                <Sparkles className="h-3.5 w-3.5" />
                Digital Growth Partner
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-200">
                <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                <span className="ml-1">4.9/5 · 40+ clients</span>
              </div>
            </div>

            <h1 className="font-heading text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Digital Marketing Agency in India: Websites, SEO &{" "}
              <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-amber-300 bg-clip-text text-transparent">
                AI Automation
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              We help businesses across India (with a strong NCR focus: Delhi, Gurugram, Noida, Faridabad)
              scale with website development, SEO, Instagram & LinkedIn marketing, Google & Meta ads, and
              lifecycle email campaigns.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact#lead-form"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/40"
              >
                Book Free Strategy Call
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="#portfolio-teaser"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
              >
                View Our Work
              </Link>
            </div>

            {/* Quick check points */}
            <ul className="mt-7 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
              {[
                "Conversion-led website architecture",
                "Performance-focused paid media",
                "Transparent weekly updates",
                "Specialized for startups and SMEs",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs text-slate-400">
              Plans from <span className="font-semibold text-amber-300">USD $85/month</span>{" "}·{" "}
              <Link href="/pricing" className="underline underline-offset-2 transition hover:text-white">
                See full pricing →
              </Link>
            </p>
          </div>

          <HeroSlider />
        </Container>

      </section>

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
          RESULTS: concrete numbers (proof + dwell time for SEO)
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-[#0d1633] to-ink-900 py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-brand-500/10 to-transparent" />
        <Container className="relative">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-200">
              Real Results
            </p>
            <h2 className="font-heading text-4xl font-bold text-white sm:text-5xl">
              Numbers that <span className="text-brand-400">actually move the business</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Average outcomes across clients in SEO, paid ads, and conversion optimization.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {resultCards.map(({ icon: Icon, metric, label, detail }) => (
              <div
                key={label}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-600/10"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600 opacity-0 transition group-hover:opacity-100" />
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-600/25">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="mt-6 font-heading text-5xl font-bold bg-gradient-to-br from-brand-500 to-brand-700 bg-clip-text text-transparent sm:text-6xl">
                  {metric}
                </div>
                <div className="mt-2 text-lg font-semibold text-ink-900">{label}</div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SCALE WITH CONFIDENCE: Stripe-style animated wave band
         ═══════════════════════════════════════════════════════════ */}
      <ScaleWithConfidence />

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
            title="Built for results, not vanity metrics"
            description="Every engagement is designed to move business outcomes: quality leads, stronger conversion rates, and profitable growth."
            align="center"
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
            title="Full-stack digital growth services"
            description="Choose individual services or combine them into one growth engine tailored to your business goals."
            align="center"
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
          PRICING OVERVIEW
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-brand-100/40 to-transparent" />
        <div className="pointer-events-none absolute -right-24 top-28 h-64 w-64 rounded-full bg-brand-200/35 blur-3xl" />
        <Container className="relative">
          <SectionHeading
            eyebrow="Pricing Overview"
            title="Plans for every stage of growth"
            description="Transparent pricing with clear deliverables. Multi-currency billing options are available."
            align="center"
          />
          <div className="mb-5 flex justify-center">
            <div className="text-center">
              <CurrencyToggle />
              <p className="mt-2 text-xs text-slate-500">Switch pricing view: USD or INR.</p>
            </div>
          </div>
          <div className="mb-8 grid gap-3 sm:grid-cols-3">
            {["Free strategy consultation", "No hidden charges", "Outcome-driven deliverables"].map((point) => (
              <div
                key={point}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm"
              >
                <CheckCircle2 className="h-4 w-4 text-brand-600" />
                {point}
              </div>
            ))}
          </div>
          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
            {homePricingSummary.map((plan) => (
              <PricingCard
                key={plan.name}
                plan={{ ...plan, cta: "View Full Pricing & Inclusions" }}
                href="/pricing"
              />
            ))}
          </div>
        </Container>
      </section>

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

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {homeAiAutomationPlans.map((plan, index) => {
              const design = aiPlanDesigns[index % aiPlanDesigns.length];
              const Icon = design.icon;

              return (
                <article
                  key={plan.name}
                  className={`relative overflow-hidden rounded-3xl border border-slate-700/80 bg-gradient-to-br ${design.surface} p-6 shadow-[0_14px_40px_rgba(5,9,24,0.4)] ring-1 ${design.ring} backdrop-blur`}
                >
                  <div className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full bg-white/10 blur-2xl" />

                  <div className="relative">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white">
                        {plan.badge}
                      </span>
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br text-white ${design.iconWrap}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                    <p className="mt-2 text-sm text-slate-200">{plan.audience}</p>
                    <p className="mt-4 text-base font-semibold text-white">
                      <PriceText value={plan.setup} />
                    </p>
                    <p className="mt-1 text-sm text-brand-100">
                      <PriceText value={plan.support} />
                    </p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-slate-300">
                      {plan.timeline}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm text-slate-200">
                      {plan.points.map((point) => (
                        <li key={point} className="flex gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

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

      {/* ═══════════════════════════════════════════════════════════
          DESIGN PRICING: recolored to brand palette for consistency
         ═══════════════════════════════════════════════════════════ */}
      <section
        id="design-pricing"
        className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-brand-50/60 py-16 sm:py-20"
      >
        <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl" />
        <Container className="relative">
          <SectionHeading
            eyebrow="Design + UX"
            title="Graphic Design and UI/UX Design with complete pricing details"
            description="Everything below includes package-wise pricing, delivery timeline, and included scope for design services."
            align="center"
          />
          <div className="mb-6 flex justify-center">
            <div className="text-center">
              <CurrencyToggle />
              <p className="mt-2 text-xs text-slate-500">Switch pricing view: USD or INR.</p>
            </div>
          </div>

          <div className="space-y-8">
            {designPricingSections.map((section) => (
              <article
                key={section.id}
                className="group relative overflow-hidden rounded-3xl border border-brand-200/60 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(212,130,10,0.18)] sm:p-8"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600" />
                <h3 className="font-heading text-2xl font-semibold text-ink-900 sm:text-3xl">{section.label}</h3>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">{section.description}</p>

                <div className="mt-6 grid gap-5 lg:grid-cols-3">
                  {section.plans.map((plan) => (
                    <article
                      key={plan.name}
                      className={cn(
                        "rounded-3xl border p-5 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(26,18,8,0.45)]",
                        "border-slate-700/50 bg-gradient-to-br from-ink-900 via-[#2a1a08] to-ink-900",
                        plan.featured && "border-brand-400/70 ring-2 ring-brand-400/40"
                      )}
                    >
                      {plan.featured ? (
                        <p className="inline-flex rounded-full border border-brand-300/50 bg-brand-500/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-100">
                          Most Popular
                        </p>
                      ) : null}
                      <h4 className="mt-3 text-xl font-semibold text-white">{plan.name}</h4>
                      <p className="mt-1 text-sm text-slate-300">{plan.audience}</p>
                      <p className="mt-3 text-base font-semibold text-brand-300">
                        <PriceText value={plan.price} />
                      </p>
                      {plan.timeline ? (
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
                          {plan.timeline}
                        </p>
                      ) : null}
                      <ul className="mt-4 space-y-2 text-sm text-slate-200">
                        {plan.points.map((point) => (
                          <li key={point} className="flex gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4">
                  <p className="text-sm text-slate-600">
                    {section.note ?? "Custom scope pricing available based on goals and complexity."}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={section.id === "graphic-design" ? "/graphic-design-services" : "/ui-ux-design-services"}
                      className="inline-flex items-center justify-center rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-700"
                    >
                      View Service Page
                    </Link>
                    <PrimaryLink href={`/pricing?category=${section.id}`} className="px-4 py-2">
                      View Full Pricing
                    </PrimaryLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          PORTFOLIO
         ═══════════════════════════════════════════════════════════ */}
      <section id="portfolio-teaser" className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Campaigns and websites that generated measurable growth"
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
            title="Latest insights on SEO, AI & marketing"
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
                  Read article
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
            title="Trusted by founders and growth teams"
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
              title="Get your free growth plan"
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
            title="Growth tips delivered every week"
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
            title="Get a clear answer. Pay a fixed price."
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
            ].map((item) => (
              <Link
                key={item.name}
                href="/audits"
                className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-brand-400 hover:shadow-md"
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
            title="Questions before getting started?"
            description="Quick answers about timelines, pricing, contracts, and communication."
          />
          <FAQAccordion items={homeFaqs} />
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          LOCATION PAGES: Delhi NCR service coverage grid
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-[#0d1633] to-ink-900 py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-brand-500/10 to-transparent" />
        <Container className="relative">
          <SectionHeading
            eyebrow="Delhi NCR Coverage"
            title="Digital marketing services across Delhi NCR"
            description="We serve businesses in Noida, Delhi, Faridabad, Ghaziabad, Greater Noida, Dwarka, Rohini, Saket, Indirapuram, and Lajpat Nagar with expert SEO, web development, Google Ads, and social media services."
            align="center"
            dark
          />
          <div className="space-y-10">
            {locationServices.map((svc) => (
              <div key={svc.slug}>
                <h3 className="mb-4 font-heading text-lg font-semibold text-white flex items-center gap-3">
                  <span className="inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand-200">
                    {svc.shortName}
                  </span>
                  {svc.name} — Delhi NCR
                </h3>
                <div className="grid gap-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
                  {locations.map((loc) => (
                    <Link
                      key={`${svc.slug}-${loc.citySlug}`}
                      href={`/${svc.slug}-${loc.citySlug}`}
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-brand-300/60 hover:bg-white/10 hover:text-brand-200"
                    >
                      <span>{svc.shortName} in {loc.city}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-brand-300" />
                    </Link>
                  ))}
                </div>
              </div>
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
            title="Discover our core growth paths"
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
          <div className="mt-8 flex flex-wrap gap-2">
            {seoKeywords.home.slice(0, 14).map((keyword) => (
              <span
                key={keyword}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm"
              >
                {keyword}
              </span>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

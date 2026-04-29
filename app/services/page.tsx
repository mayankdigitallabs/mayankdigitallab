import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  TrendingUp,
  Users,
  Award,
  Target,
} from "lucide-react";
import { CurrencyToggle } from "@/components/currency/CurrencyToggle";
import { PriceText } from "@/components/currency/PriceText";
import { detailedServices } from "@/data/services";
import { internalLinkGroups, seoKeywords } from "@/data/seo";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconResolver } from "@/components/IconResolver";

export const metadata: Metadata = {
  title: "Digital Marketing Services: SEO, Google Ads, Websites & AI Automation",
  description:
    "Mayank Digital Labs offers SEO, Google Ads, Meta Ads, website development, social media, email marketing, graphic design, and AI automation services for businesses worldwide. Starting from $85/month.",
  keywords: [...seoKeywords.services],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Digital Marketing Services: SEO, Ads, Websites & AI | Mayank Digital Labs",
    description:
      "SEO, Google Ads, Meta Ads, website development, social media, and AI automation for global growth. 9 service lines. Starting from $85/month.",
    url: `${siteConfig.domain}/services`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Services by Mayank Digital Labs: SEO, Ads, Websites, AI Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Services | Mayank Digital Labs",
    description:
      "SEO, Google Ads, Meta Ads, websites & AI automation for global businesses. Starting from $85/month.",
    images: ["/og-image.png"],
  },
};

const servicesBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
    { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.domain}/services` }
  ]
};

const servicesWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteConfig.domain}/services#webpage`,
  url: `${siteConfig.domain}/services`,
  name: "Digital Marketing Services: SEO, Google Ads, Websites & AI Automation | Mayank Digital Labs",
  description:
    "Mayank Digital Labs offers 9 digital marketing services: website development, SEO, Google Ads, Meta Ads, social media, email automation, graphic design, UI/UX design, and AI agent automation.",
  isPartOf: { "@id": `${siteConfig.domain}/#website` },
  about: { "@id": `${siteConfig.domain}/#organization` },
  inLanguage: "en",
  breadcrumb: { "@id": `${siteConfig.domain}/services#breadcrumb` },
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2"] }
};

const servicesItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Digital Marketing Services by Mayank Digital Labs",
  description: "Complete list of digital marketing, web development, and AI automation services",
  numberOfItems: 9,
  itemListElement: [
    { "@type": "ListItem", position: 1, item: { "@type": "Service", name: "Website Design & Development", description: "High-performance websites built to convert visitors into leads.", url: `${siteConfig.domain}/services#website-design-development`, provider: { "@id": `${siteConfig.domain}/#organization` }, offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", price: "300", priceCurrency: "USD", description: "Starting price per project" } } } },
    { "@type": "ListItem", position: 2, item: { "@type": "Service", name: "SEO Services", description: "Technical SEO, on-page optimization, content strategy, and link building.", url: `${siteConfig.domain}/services#seo-services`, provider: { "@id": `${siteConfig.domain}/#organization` }, offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", price: "120", priceCurrency: "USD", unitText: "per month" } } } },
    { "@type": "ListItem", position: 3, item: { "@type": "Service", name: "Google Ads Management", description: "Intent-driven search campaigns optimized to generate qualified leads.", url: `${siteConfig.domain}/services#google-ads-management`, provider: { "@id": `${siteConfig.domain}/#organization` }, offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", price: "120", priceCurrency: "USD", unitText: "per month" } } } },
    { "@type": "ListItem", position: 4, item: { "@type": "Service", name: "Meta Ads Management", description: "Facebook and Instagram ad campaigns for awareness, leads, and sales.", url: `${siteConfig.domain}/services#meta-ads-management`, provider: { "@id": `${siteConfig.domain}/#organization` } } },
    { "@type": "ListItem", position: 5, item: { "@type": "Service", name: "Instagram & LinkedIn Marketing", description: "Social media strategy, content creation, and community management.", url: `${siteConfig.domain}/services#social-media-marketing`, provider: { "@id": `${siteConfig.domain}/#organization` } } },
    { "@type": "ListItem", position: 6, item: { "@type": "Service", name: "Email Marketing & Automation", description: "Lifecycle email campaigns with welcome sequences, nurture flows, and re-engagement automations.", url: `${siteConfig.domain}/services#email-marketing`, provider: { "@id": `${siteConfig.domain}/#organization` } } },
    { "@type": "ListItem", position: 7, item: { "@type": "Service", name: "Graphic Design Services", description: "Social media creatives, campaign banners, and brand collateral systems.", url: `${siteConfig.domain}/graphic-design-services`, provider: { "@id": `${siteConfig.domain}/#organization` } } },
    { "@type": "ListItem", position: 8, item: { "@type": "Service", name: "UI/UX Design Services", description: "Wireframes, high-fidelity interface design, and developer-ready documentation.", url: `${siteConfig.domain}/ui-ux-design-services`, provider: { "@id": `${siteConfig.domain}/#organization` } } },
    { "@type": "ListItem", position: 9, item: { "@type": "Service", name: "AI Agent Automation", description: "Custom AI agents for lead qualification, CRM automation, and workflow orchestration.", url: `${siteConfig.domain}/ai-agent-automation-services`, provider: { "@id": `${siteConfig.domain}/#organization` }, offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", price: "220", priceCurrency: "USD", unitText: "per month" } } } }
  ]
};

const serviceImages = [
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1400&q=80",
];

const heroStats = [
  { value: "150+", label: "Projects delivered" },
  { value: "40+", label: "Happy clients worldwide" },
  { value: "4.9★", label: "Average client rating" },
  { value: "7 yrs", label: "Industry experience" },
];

const whyUs = [
  {
    icon: TrendingUp,
    title: "ROI-focused execution",
    description: "Every campaign is tied to qualified leads, conversion rate, and CAC: not vanity metrics.",
  },
  {
    icon: Zap,
    title: "Fast turnaround",
    description: "Most engagements kick off within 48 hours. Websites ship in 2–4 weeks, SEO results in 90 days.",
  },
  {
    icon: Users,
    title: "Senior-led team",
    description: "You work directly with experienced strategists: no junior handoffs, no layered agencies.",
  },
  {
    icon: Award,
    title: "Transparent reporting",
    description: "Plain-language weekly updates and monthly reports with clear next steps: no jargon walls.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description: "We audit your current setup, understand your goals, and map a 90-day execution plan.",
  },
  {
    step: "02",
    title: "Design & Build",
    description: "Our team designs, develops, and sets up everything: while you focus on running your business.",
  },
  {
    step: "03",
    title: "Launch & Optimize",
    description: "We launch campaigns, track performance, and optimize weekly based on real data.",
  },
  {
    step: "04",
    title: "Scale & Report",
    description: "You get monthly reports, strategy calls, and a clear path to scale what's working.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-slate-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesWebPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesItemListSchema) }} />

      {/* ── HERO: dark with gradient + stats ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-ink-900 to-[#1a1208] pb-24 pt-20 text-white sm:pt-28">
        {/* Decorative gradient blobs */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-brand-400/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,130,10,0.12),transparent_60%)]" />

        <Container className="relative">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-200">
              <Sparkles className="h-3.5 w-3.5" />
              Our Services
            </div>
            <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Growth systems that <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-brand-500 bg-clip-text text-transparent">actually convert</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              Websites, SEO, paid ads, AI automation, email, and design: engineered to generate leads, revenue, and
              brand authority for businesses worldwide.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact#lead-form"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/40"
              >
                Book a Free Strategy Call
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
              >
                Explore Services
              </Link>
            </div>

            <div className="mt-10">
              <CurrencyToggle />
              <p className="mt-2 text-xs text-slate-400">Toggle pricing between USD and INR.</p>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-16 grid grid-cols-2 gap-4 border-t border-white/10 pt-10 sm:grid-cols-4 sm:gap-8">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-3xl font-bold text-white sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-slate-400 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="relative -mt-12 pb-8">
        <Container>
          <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-ink-900/5 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
            {whyUs.map(({ icon: Icon, title, description }) => (
              <div key={title} className="group">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-600 transition group-hover:scale-110 group-hover:from-brand-500 group-hover:to-brand-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-ink-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── SERVICES: numbered cards with gradient accents ── */}
      <section id="services" className="py-20 sm:py-24">
        <Container>
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="mb-3 inline-flex rounded-full bg-brand-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
              What We Do
            </p>
            <h2 className="font-heading text-4xl font-bold text-ink-900 sm:text-5xl">
              Full-stack digital marketing,<br className="hidden sm:inline" />
              <span className="text-brand-600">built for real growth</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Nine proven service lines. One integrated team. Pick what you need: or combine them into
              one growth engine.
            </p>
          </div>

          <div id="performance-ads" className="relative -top-24 h-0" />

          <div className="space-y-8">
            {detailedServices.map((service, index) => {
              const isReverse = index % 2 === 1;
              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-600/10"
                >
                  {/* Gradient accent line on hover */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600 opacity-0 transition group-hover:opacity-100" />

                  <div className="grid items-center gap-0 lg:grid-cols-[1.1fr_0.9fr]">
                    {/* TEXT */}
                    <div className={`p-8 sm:p-10 lg:p-12 ${isReverse ? "lg:order-2" : ""}`}>
                      <div className="flex items-center gap-4">
                        <span className="font-heading text-5xl font-bold text-slate-200 transition group-hover:text-brand-200 sm:text-6xl">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-600/25">
                          <IconResolver name={service.icon} className="h-5 w-5" />
                        </span>
                      </div>

                      <h3 className="mt-5 font-heading text-3xl font-bold text-ink-900 sm:text-4xl">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-slate-600">
                        {service.shortDescription}
                      </p>

                      {/* Pricing pill */}
                      <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2">
                        <Target className="h-4 w-4 text-brand-600" />
                        <span className="text-sm font-semibold text-brand-700">
                          <PriceText value={service.pricingNote} />
                        </span>
                      </div>

                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-1">
                        {service.includeList.map((point) => (
                          <li key={point} className="flex gap-2.5 text-sm text-slate-700">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap gap-3">
                        <Link
                          href="/contact#lead-form"
                          className="group/btn inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
                        >
                          Get Custom Proposal
                          <ArrowRight className="h-4 w-4 transition group-hover/btn:translate-x-0.5" />
                        </Link>
                        <Link
                          href="/pricing"
                          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-400 hover:text-brand-700"
                        >
                          See Pricing
                        </Link>
                      </div>
                    </div>

                    {/* IMAGE */}
                    <div className={`relative h-64 overflow-hidden lg:h-full lg:min-h-[520px] ${isReverse ? "lg:order-1" : ""}`}>
                      <Image
                        src={serviceImages[index % serviceImages.length]}
                        alt={`${service.title} service illustration`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        quality={75}
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      {/* Dark overlay with gradient */}
                      <div
                        className={`absolute inset-0 ${isReverse ? "bg-gradient-to-r" : "bg-gradient-to-l"} from-ink-900/60 via-ink-900/20 to-transparent`}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── PROCESS TIMELINE ── */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 inline-flex rounded-full bg-brand-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
              How We Work
            </p>
            <h2 className="font-heading text-4xl font-bold text-ink-900 sm:text-5xl">
              A simple 4-step process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              No messy onboarding. No confusion. Just a clean path from discovery to scale.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <div
                key={step.step}
                className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-7 transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-600/10"
              >
                <div className="font-heading text-5xl font-bold bg-gradient-to-br from-brand-400 to-brand-600 bg-clip-text text-transparent">
                  {step.step}
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-ink-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
                {i < processSteps.length - 1 && (
                  <div className="absolute -right-3 top-1/2 hidden h-px w-6 -translate-y-1/2 bg-gradient-to-r from-brand-400 to-transparent lg:block" />
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── KEYWORD CHIPS / EXPLORE NEXT ── */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Explore Next"
            title="Connect services with pricing, proof, and booking"
            description="Use these internal paths to compare options, validate fit, and move to execution quickly."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {internalLinkGroups.services.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-700 hover:shadow-md"
              >
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {seoKeywords.services.slice(0, 16).map((keyword) => (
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

      {/* ── FINAL CTA ── */}
      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-900 via-[#2a1a08] to-ink-900 p-10 text-center shadow-2xl sm:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand-600/20 blur-3xl" />

            <div className="relative">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-200">
                <Sparkles className="h-3.5 w-3.5" />
                Ready to Grow?
              </div>
              <h2 className="mx-auto max-w-3xl font-heading text-4xl font-bold text-white sm:text-5xl">
                Need a custom bundle across <span className="text-brand-400">multiple services?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                We'll combine website, SEO, social, ads, email, and AI automation into one integrated growth
                engine aligned to your goals and budget.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact#lead-form"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-brand-600/40 transition hover:bg-brand-700"
                >
                  Talk to Mayank Digital Labs
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
                >
                  View Our Work
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

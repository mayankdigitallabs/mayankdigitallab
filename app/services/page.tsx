import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Zap,
  TrendingUp,
  Users,
  Award,
  Target,
} from "lucide-react";
import { PriceText } from "@/components/currency/PriceText";
import { detailedServices } from "@/data/services";
import { internalLinkGroups, seoKeywords } from "@/data/seo";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconResolver } from "@/components/IconResolver";
import { PageBanner, BannerStatsRight } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "Digital Marketing Services India 2026",
  description:
    "Digital marketing services in India: SEO, Google Ads, Meta Ads, website development, social media, email automation, design, and AI automation services.",
  keywords: [],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Digital Marketing Services India 2026",
    description:
      "SEO, Google Ads, Meta Ads, website development, and AI automation services for global business growth with India delivery expertise.",
    url: `${siteConfig.domain}/services`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Services by Mayank Digital Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Services in India | Mayank Digital Labs",
    description:
      "SEO, Google Ads, Meta Ads, websites, and AI automation services for businesses in India and worldwide.",
    images: ["/opengraph-image"],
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
    "Mayank Digital Labs offers digital marketing services: website development, SEO, Google Ads, Meta Ads, social media, email automation, graphic design, UI/UX design, and AI agent automation.",
  isPartOf: { "@id": `${siteConfig.domain}/#website` },
  about: { "@id": `${siteConfig.domain}/#organization` },
  inLanguage: "en",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2"] }
};

const whyUs = [
  {
    icon: TrendingUp,
    title: "ROI-focused execution",
    description: "Every campaign ties to qualified leads, conversion rate, and CAC — not vanity metrics.",
  },
  {
    icon: Zap,
    title: "Fast turnaround",
    description: "Engagements kick off within 48 hours. Websites in 2–4 weeks, SEO results in 90 days.",
  },
  {
    icon: Users,
    title: "Senior-led team",
    description: "You work directly with experienced strategists — no junior handoffs, no agency layers.",
  },
  {
    icon: Award,
    title: "Transparent reporting",
    description: "Weekly updates and monthly reports in plain language with clear next steps.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description: "We audit your setup, understand your goals, and map a 90-day execution plan.",
  },
  {
    step: "02",
    title: "Design & Build",
    description: "Our team designs, develops, and sets up everything while you focus on your business.",
  },
  {
    step: "03",
    title: "Launch & Optimize",
    description: "We launch campaigns, track performance, and optimize weekly based on real data.",
  },
  {
    step: "04",
    title: "Scale & Report",
    description: "You get monthly reports, strategy calls, and a clear path to scale what works.",
  },
];

export default function ServicesPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesWebPageSchema) }} />

      {/* ── BANNER — untouched ── */}
      <PageBanner
        image="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Mayank Digital Labs services - SEO, Google Ads, web development, AI automation"
        label="OUR SERVICES"
        heading={<>Digital marketing services<br />in India that<br /><span style={{ color: "#d4820a" }}>actually convert.</span></>}
        subtitle="Websites, SEO, paid ads, AI automation, email, and design — engineered to generate leads, revenue, and brand authority for businesses worldwide."
        cta={
          <div className="flex flex-wrap gap-4">
            <a href="/contact#lead-form" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#385df7", color:"#fff", fontFamily:"'Inter',sans-serif", fontWeight:700, fontSize:14, padding:"12px 28px", borderRadius:999, textDecoration:"none" }}>
              Book a Free Strategy Call
            </a>
            <a href="#services" style={{ display:"inline-flex", alignItems:"center", gap:8, border:"1px solid rgba(255,255,255,0.25)", color:"#fff", fontFamily:"'Inter',sans-serif", fontWeight:600, fontSize:14, padding:"12px 28px", borderRadius:999, textDecoration:"none", background:"rgba(255,255,255,0.06)" }}>
              Explore Services
            </a>
          </div>
        }
        right={<BannerStatsRight stats={[
          { value: "40+", label: "Happy Clients Worldwide" },
          { value: "150+", label: "Projects Delivered" },
          { value: "12+", label: "Countries Served" },
          { value: "7 yrs", label: "Industry Experience" },
        ]} />}
      />

      {/* ── WHY CHOOSE US — floating card ── */}
      <section className="relative z-10 -mt-14 pb-0">
        <Container>
          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-ink-900/5 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map(({ icon: Icon, title, description }, i) => (
              <div
                key={title}
                className={`p-8 ${i > 0 ? "border-t border-slate-100 sm:border-t-0 sm:border-l sm:border-slate-100" : ""}`}
              >
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{ background: "rgba(212,130,10,0.1)", color: "#d4820a" }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <p className="font-heading text-lg font-bold text-ink-900">{title}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── SERVICES GRID ── */}
      <section id="services" className="bg-[#060d1f] py-24 sm:py-28">
        <Container>
          <div className="mb-14 max-w-3xl">
            <div className="mb-5 flex items-center gap-3.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: "#d4820a" }}>
                What We Do
              </span>
              <div className="h-px w-11" style={{ background: "#d4820a" }} />
            </div>
            <h2 className="font-heading text-5xl font-bold text-white sm:text-6xl">
              Services built to <span style={{ color: "#d4820a" }}>generate revenue</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
              Ten proven service lines. One integrated team. Pick what you need, or stack them into one growth engine.
            </p>
          </div>

          <div id="performance-ads" className="relative -top-24 h-0" />

          <div className="grid gap-6 md:grid-cols-2">
            {detailedServices.map((service, index) => (
              <article
                key={service.slug}
                id={service.slug}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#0d1633] to-[#090e1e] p-8 transition-all duration-300 hover:border-[#d4820a]/30 hover:shadow-2xl hover:shadow-[#d4820a]/[0.08]"
              >
                {/* Top row: icon + number */}
                <div className="mb-6 flex items-start justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      background: "rgba(212,130,10,0.12)",
                      border: "1px solid rgba(212,130,10,0.25)",
                      color: "#d4820a",
                    }}
                  >
                    <IconResolver name={service.icon} className="h-5 w-5" />
                  </div>
                  <span className="font-heading text-6xl font-bold leading-none text-white/[0.05]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-heading text-2xl font-bold text-white">{service.title}</h3>

                {/* Outcome — key value promise */}
                {service.outcome && (
                  <p className="mt-2 text-sm font-semibold" style={{ color: "#d4820a" }}>
                    {service.outcome}
                  </p>
                )}

                {/* Description */}
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{service.shortDescription}</p>

                {/* Divider */}
                <div className="my-6 h-px bg-white/[0.07]" />

                {/* Include list */}
                <ul className="space-y-2.5">
                  {service.includeList.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "#d4820a" }} />
                      <span className="text-sm leading-relaxed text-slate-300">{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Price badge */}
                <div
                  className="mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2"
                  style={{
                    background: "rgba(212,130,10,0.1)",
                    border: "1px solid rgba(212,130,10,0.2)",
                  }}
                >
                  <Target className="h-3.5 w-3.5" style={{ color: "#f5c97a" }} />
                  <span className="text-xs font-semibold" style={{ color: "#f5c97a" }}>
                    <PriceText value={service.pricingNote} />
                  </span>
                </div>

                {/* CTAs */}
                <div className="mt-5 flex gap-3">
                  <Link
                    href="/contact#lead-form"
                    className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white transition hover:brightness-110"
                    style={{ background: "linear-gradient(135deg, #d4820a, #b06008)" }}
                  >
                    Get a Proposal
                    <ArrowRight className="h-4 w-4 transition group-hover/btn:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center justify-center rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-white/60 transition hover:border-white/25 hover:text-white"
                  >
                    Pricing
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ── PROCESS TIMELINE ── */}
      <section className="bg-white py-24 sm:py-28">
        <Container>
          <div className="mb-16 max-w-2xl">
            <div className="mb-5 flex items-center gap-3.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: "#d4820a" }}>
                How We Work
              </span>
              <div className="h-px w-11" style={{ background: "#d4820a" }} />
            </div>
            <h2 className="font-heading text-5xl font-bold text-ink-900 sm:text-6xl">
              From brief to <span style={{ color: "#d4820a" }}>results in 4 steps</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-500">
              No messy onboarding. No confusion. A clean path from day one to scale.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <div key={step.step} className="relative">
                {/* Step number */}
                <div
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl font-heading text-xl font-bold text-white"
                  style={{ background: "linear-gradient(135deg, #d4820a, #b06008)" }}
                >
                  {step.step}
                </div>
                {/* Connector line between steps */}
                {i < processSteps.length - 1 && (
                  <div
                    className="absolute left-14 top-7 hidden h-px lg:block"
                    style={{
                      width: "calc(100% - 3.5rem + 2.5rem)",
                      background: "linear-gradient(90deg, rgba(212,130,10,0.5), transparent)",
                    }}
                  />
                )}
                <h3 className="font-heading text-xl font-bold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── EXPLORE NEXT ── */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Explore Next"
            title={<>Compare pricing, proof, <span style={{ color: "#d4820a" }}>and fit</span></>}
            description="Use these pages to validate options and move to execution quickly."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {internalLinkGroups.services.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-[#d4820a]/30 hover:text-[#d4820a] hover:shadow-md"
              >
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#d4820a]" />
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
      <section className="bg-slate-50 pb-20 sm:pb-24">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-900 via-[#2a1a08] to-ink-900 p-10 sm:p-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl" style={{ background: "rgba(212,130,10,0.18)" }} />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-3xl" style={{ background: "rgba(212,130,10,0.14)" }} />

            <div className="relative text-center">
              <div className="mb-6 flex items-center justify-center gap-3.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: "#d4820a" }}>
                  Ready to Grow?
                </span>
                <div className="h-px w-11" style={{ background: "#d4820a" }} />
              </div>

              <h2 className="mx-auto max-w-3xl font-heading text-4xl font-bold text-white sm:text-5xl">
                Need a custom bundle across{" "}
                <span style={{ color: "#d4820a" }}>multiple services?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                We'll combine website, SEO, social, ads, email, and AI automation into one integrated growth engine aligned to your goals and budget.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact#lead-form"
                  className="group inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white transition hover:brightness-110"
                  style={{
                    background: "linear-gradient(135deg, #d4820a, #b06008)",
                    boxShadow: "0 8px 32px rgba(212,130,10,0.35)",
                  }}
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

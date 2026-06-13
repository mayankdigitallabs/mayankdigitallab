import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Target, TrendingUp, BarChart3, Zap, ShieldCheck, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { FAQItem } from "@/lib/types";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Google Ads Agency in Gurugram - PPC Management | Mayank Digital Labs",
  description:
    "Expert Google Ads agency in Gurugram. Mayank Digital Labs manages Search, Display, and Performance Max campaigns for Gurugram businesses. Lowest cost-per-lead guaranteed. Free audit.",
  keywords: [
    "google ads agency gurugram",
    "google ads management gurgaon",
    "ppc agency gurugram",
    "google adwords expert gurugram",
    "search ads management gurugram",
    "performance max gurugram",
    "google ads consultant india",
    "paid search agency gurugram"
  ],
  alternates: {
    canonical: "/google-ads-agency-gurugram"
  },
  openGraph: {
    title: "Google Ads Agency in Gurugram - PPC Management | Mayank Digital Labs",
    description:
      "Google Search, Display, and Performance Max ad campaigns for Gurugram businesses. Lowest cost-per-lead, weekly reporting, no hidden fees.",
    url: `${siteConfig.domain}/google-ads-agency-gurugram`,
    type: "website",
    locale: "en_US"
  }
};

const adServices = [
  {
    icon: Search,
    title: "Google Search Ads",
    description:
      "Show your business at the top of Google when customers in Gurugram search for your exact service. Pay only when someone clicks - zero wasted impressions."
  },
  {
    icon: Target,
    title: "Performance Max Campaigns",
    description:
      "Google's AI-powered format that shows your ads across Search, YouTube, Maps, and Display simultaneously - maximising reach for the same budget."
  },
  {
    icon: TrendingUp,
    title: "Remarketing Campaigns",
    description:
      "Re-engage visitors who came to your website but didn't convert. Remarketing ads have 3–5x higher CTR than standard display ads."
  },
  {
    icon: BarChart3,
    title: "Conversion Tracking & Analytics",
    description:
      "We set up full conversion tracking (calls, form fills, purchases) so you know exactly which ads are generating revenue - not just clicks."
  },
  {
    icon: Zap,
    title: "Landing Page Optimisation",
    description:
      "A great ad with a weak landing page wastes money. We optimise or build dedicated landing pages that convert visitors into leads and customers."
  },
  {
    icon: ShieldCheck,
    title: "Monthly Reporting",
    description:
      "Clear weekly and monthly reports: ad spend, clicks, conversions, cost-per-lead, and recommendations for the next sprint - no jargon, just numbers."
  }
];

const faqs: FAQItem[] = [
  {
    question: "How much do Google Ads cost for a Gurugram business?",
    answer:
      "Ad spend varies by industry. Most Gurugram SMBs start with INR 15,000–50,000/month in ad budget. Our management fee starts from INR 8,000/month (USD $95/month). We recommend a combined budget of at least INR 20,000/month to see meaningful results."
  },
  {
    question: "How quickly can Google Ads generate leads?",
    answer:
      "Google Ads can generate leads within days of launch. Unlike SEO which takes months, paid search ads go live immediately after account approval and campaign setup - typically 3–7 business days."
  },
  {
    question: "Do you work on existing Google Ads accounts or only new ones?",
    answer:
      "Both. We can take over and optimise an existing underperforming account, or build a new account from scratch. We start with a free audit to identify waste and opportunities before making changes."
  },
  {
    question: "What industries do you run Google Ads for in Gurugram?",
    answer:
      "We have run campaigns for real estate, coaching, healthcare, e-commerce, legal services, restaurants, interior design, and IT services in Gurugram and Delhi NCR."
  },
  {
    question: "Can you run Meta Ads (Facebook/Instagram) alongside Google Ads?",
    answer:
      "Yes. Most of our clients run both Google Ads and Meta Ads simultaneously for maximum funnel coverage - Google captures search intent, Meta builds brand awareness and retargeting."
  }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer }
  }))
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Google Ads Management in Gurugram",
  serviceType: "Pay-Per-Click Advertising",
  provider: {
    "@type": "LocalBusiness",
    name: siteConfig.brandName,
    url: siteConfig.domain,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122022",
      addressCountry: "IN"
    },
    telephone: siteConfig.phone
  },
  areaServed: ["Gurugram", "Delhi NCR", "India", "Worldwide"]
};

export default function GoogleAdsAgencyGurugramPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* Hero */}
      <section className="bg-ink-900 pb-16 pt-20 text-white sm:pt-24">
        <Container className="max-w-4xl">
          <p className="mb-4 inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">
            Google Ads · Gurugram
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            Google Ads Agency in Gurugram - Get Leads Fast
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
            <strong className="text-white">Mayank Digital Labs</strong> is a Google Ads management agency in Gurugram. We set up, manage, and optimise Search, Display, and Performance Max campaigns to generate qualified leads for your Gurugram business - at the lowest possible cost-per-lead.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PrimaryLink href="/contact#lead-form">Get Free Google Ads Audit</PrimaryLink>
            <Link
              href="/pricing?category=ads-management"
              className="inline-flex items-center justify-center rounded-full border border-slate-400 px-6 py-3 text-sm font-semibold text-white transition hover:border-brand-300 hover:text-brand-200"
            >
              View Ads Pricing
            </Link>
          </div>
          <ul className="mt-6 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
            {[
              "Free Google Ads audit for existing accounts",
              "Campaigns live within 3–7 business days",
              "Full conversion tracking - calls, forms, purchases",
              "Weekly performance reports - no jargon"
            ].map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-300" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Why Google Ads */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Why Google Ads"
            title="Why Gurugram businesses choose Google Ads for lead generation"
            description="Google Ads puts your business in front of customers who are actively searching for what you offer - right now, not months from now."
          />
          <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-600 leading-relaxed space-y-4">
            <p>
              Unlike social media ads where you interrupt people scrolling their feed, Google Search Ads reach people with <strong>active buying intent</strong>. When someone types "digital marketing agency Gurugram" or "plumber near me Gurgaon" - they are ready to hire right now.
            </p>
            <p>
              For Gurugram businesses in competitive industries like real estate, coaching, legal, and healthcare - Google Ads is often the fastest route to qualified leads while your SEO rankings build organically.
            </p>
            <p>
              The challenge is setup and management. Poorly structured campaigns waste 40–60% of ad spend on irrelevant clicks. Our Gurugram Google Ads team sets up proper match types, negative keywords, ad extensions, and conversion tracking to ensure every rupee works.
            </p>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="What We Manage"
            title="Google Ads services included in our Gurugram packages"
            description="Full-service PPC management - from account setup to creative and ongoing optimisation."
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {adServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-lg font-semibold text-ink-900">{service.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* How we work */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Our Process"
            title="How we set up Google Ads for Gurugram businesses"
            description="A structured onboarding process that gets campaigns live fast and optimised from day one."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { step: "01", title: "Free Account Audit", detail: "If you have an existing account, we audit spend patterns, Quality Scores, and wasted budget before rebuilding." },
              { step: "02", title: "Keyword & Competitor Research", detail: "We identify exact keywords your Gurugram customers search and analyse what competitors are bidding on." },
              { step: "03", title: "Campaign Build & Tracking Setup", detail: "We build ad groups, write ad copy, set up negative keywords, and install full conversion tracking." },
              { step: "04", title: "Launch & Optimise Weekly", detail: "After launch, we optimise bids, pause wasted keywords, test ad copy variants, and improve Quality Scores weekly." }
            ].map((item) => (
              <article key={item.step} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-700">Step {item.step}</p>
                <h3 className="mt-2 text-lg font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.detail}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Internal links */}
      <section className="bg-white py-12 sm:py-14">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Related Services"
            title="Combine Google Ads with SEO and social media for full-funnel growth"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "Digital Marketing Agency Gurugram", href: "/digital-marketing-agency-gurugram" },
              { label: "SEO Agency Gurugram", href: "/seo-agency-gurugram" },
              { label: "AI Agent Automation Services", href: "/ai-agent-automation-services" },
              { label: "View Google Ads Pricing", href: "/pricing?category=ads-management" },
              { label: "Complete SEO Guide 2026", href: "/blog/complete-seo-guide-2026" },
              { label: "Book Free Strategy Call", href: "/contact#lead-form" }
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-brand-300 hover:text-brand-700"
              >
                {item.label} →
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Common Google Ads questions from Gurugram businesses"
            description="Honest answers about budget, timelines, and what to expect."
          />
          <FAQAccordion items={faqs} />
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink-900 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-4">FREE GOOGLE ADS AUDIT</p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
            Stop wasting ad budget - start generating qualified leads
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            We will audit your Google Ads account for free and show you exactly where your budget is being wasted and how to fix it. Or we will build a new campaign from scratch. No commitment required.
          </p>
          <div className="mt-8">
            <PrimaryLink href="/contact#lead-form">Get Your Free Google Ads Audit →</PrimaryLink>
          </div>
          <p className="mt-4 text-xs text-slate-400">📍 Sector 39, Gurugram · {siteConfig.phone}</p>
        </Container>
      </section>
    </div>
  );
}

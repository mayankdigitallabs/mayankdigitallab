import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, TrendingUp, Search, FileText, Link2, BarChart3 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { FAQItem } from "@/lib/types";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "SEO Agency in Gurugram - Rank #1 on Google | Mayank Digital Labs",
  description:
    "Top SEO agency in Gurugram. Mayank Digital Labs offers technical SEO, local SEO, content SEO, and link building to help Gurugram businesses rank higher on Google. Free SEO audit.",
  keywords: [
    "seo agency gurugram",
    "seo company gurgaon",
    "best seo services gurugram",
    "local seo gurugram",
    "technical seo agency gurugram",
    "seo consultant gurugram",
    "google ranking service gurugram",
    "seo packages india"
  ],
  alternates: {
    canonical: "/seo-agency-gurugram"
  },
  openGraph: {
    title: "SEO Agency in Gurugram | Rank Higher on Google - Mayank Digital Labs",
    description:
      "Technical SEO, local SEO, content strategy, and link building for Gurugram businesses. Free SEO audit available.",
    url: `${siteConfig.domain}/seo-agency-gurugram`,
    type: "website",
    locale: "en_US"
  }
};

const seoServices = [
  {
    icon: Search,
    title: "Technical SEO",
    description:
      "Fix crawl errors, improve site speed, set up canonical tags, structured data, XML sitemaps, and ensure Google can index every page correctly."
  },
  {
    icon: FileText,
    title: "On-Page SEO & Content",
    description:
      "Keyword research, meta title and description optimisation, H1/H2 structure, internal linking, and content that matches search intent exactly."
  },
  {
    icon: TrendingUp,
    title: "Local SEO in Gurugram",
    description:
      "Optimise your Google Business Profile, build local citations, earn reviews, and rank in the Google Maps 3-pack for Gurugram searches."
  },
  {
    icon: Link2,
    title: "Link Building",
    description:
      "Earn high-quality backlinks from relevant Indian and international websites to build domain authority and outrank your Gurugram competitors."
  },
  {
    icon: BarChart3,
    title: "SEO Reporting & Analytics",
    description:
      "Monthly reports with keyword rankings, organic traffic growth, click-through rates, and conversion attribution - easy to read, no jargon."
  }
];

const seoProcess = [
  { step: "01", title: "Free SEO Audit", detail: "We audit your current rankings, technical health, content gaps, and backlink profile - and share a prioritised fix list." },
  { step: "02", title: "Keyword Strategy", detail: "We identify low-competition, high-intent keywords your Gurugram customers are searching for right now." },
  { step: "03", title: "On-Page Optimisation", detail: "Fix title tags, meta descriptions, page structure, internal links, and schema markup across your entire site." },
  { step: "04", title: "Content & Link Building", detail: "Publish SEO-optimised blog content and earn backlinks from relevant industry sources to grow your domain authority." },
  { step: "05", title: "Monthly Reporting", detail: "Track keyword movement, traffic growth, and leads attributed to organic search - every month, every time." }
];

const faqs: FAQItem[] = [
  {
    question: "How long does SEO take to show results in Gurugram?",
    answer:
      "Most businesses see measurable improvement in 3–6 months. Local SEO and low-competition keywords often rank faster - sometimes within 4–8 weeks of optimisation."
  },
  {
    question: "Do you offer local SEO for Gurugram businesses specifically?",
    answer:
      "Yes. We optimise your Google Business Profile, build Gurugram-specific citations, manage reviews, and target location-based keywords to get you into the local 3-pack."
  },
  {
    question: "How is your SEO pricing structured?",
    answer:
      "We offer monthly SEO retainers starting from INR 15,000/month (USD $185/month). Pricing varies based on competition level, number of target keywords, and content volume required."
  },
  {
    question: "Do you work on websites built with WordPress, Shopify, or custom code?",
    answer:
      "Yes. We work with all major platforms - WordPress, Shopify, Wix, Webflow, Next.js, and custom-coded sites."
  },
  {
    question: "Can SEO work alongside Google Ads?",
    answer:
      "Absolutely. SEO and Google Ads complement each other - Ads gives you immediate visibility while SEO builds long-term organic rankings. Many of our clients run both simultaneously."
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
  name: "SEO Services in Gurugram",
  serviceType: "Search Engine Optimisation",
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

export default function SEOAgencyGurugramPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* Hero */}
      <section className="bg-ink-900 pb-16 pt-20 text-white sm:pt-24">
        <Container className="max-w-4xl">
          <p className="mb-4 inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">
            SEO Agency · Gurugram
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            SEO Agency in Gurugram - Rank Higher on Google
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
            <strong className="text-white">Mayank Digital Labs</strong> is a dedicated SEO agency in Gurugram helping local businesses rank on the first page of Google. We cover technical SEO, local SEO, content strategy, and link building - everything your site needs to outrank competitors in Gurugram and across India.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PrimaryLink href="/contact#lead-form">Get Free SEO Audit</PrimaryLink>
            <Link
              href="/pricing?category=seo-retainers"
              className="inline-flex items-center justify-center rounded-full border border-slate-400 px-6 py-3 text-sm font-semibold text-white transition hover:border-brand-300 hover:text-brand-200"
            >
              View SEO Pricing
            </Link>
          </div>
          <ul className="mt-6 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
            {[
              "Free SEO audit for new clients",
              "Local SEO + Google Maps ranking",
              "Monthly ranking reports included",
              "Works on WordPress, Shopify, Next.js"
            ].map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-300" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* What SEO does */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Why SEO Matters"
            title="What does SEO actually do for your Gurugram business?"
            description="SEO (Search Engine Optimisation) means making your website appear higher on Google when customers in Gurugram search for your products or services."
          />
          <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-600 leading-relaxed space-y-4">
            <p>
              Think of it this way: if someone in Gurugram searches "best interior designer near me" or "website development company Gurugram" - your business should appear on page 1. If it doesn&apos;t, those customers are going to your competitors.
            </p>
            <p>
              Unlike Google Ads, SEO is a long-term channel. Once you rank, you get free clicks every month - without paying per click. A well-ranked blog post or service page can bring in qualified leads for years.
            </p>
            <p>
              Mayank Digital Labs has helped businesses in Gurugram, Noida, Delhi, and internationally go from invisible on Google to ranking on page 1 for their most valuable keywords.
            </p>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="SEO Services"
            title="What's included in our SEO service in Gurugram"
            description="A full-service approach that covers every layer of SEO - technical, on-page, content, and authority."
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {seoServices.map((service) => {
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

      {/* Process */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Our Process"
            title="How we run SEO campaigns for Gurugram businesses"
            description="A structured, transparent process from audit to results."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {seoProcess.map((item) => (
              <article key={item.step} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-700">Step {item.step}</p>
                <h3 className="mt-2 text-base font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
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
            title="Combine SEO with other services for faster growth"
            description="SEO works best when paired with good content, a fast website, and paid ads for immediate traffic."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "Digital Marketing Agency Gurugram", href: "/digital-marketing-agency-gurugram" },
              { label: "Google Ads Agency Gurugram", href: "/google-ads-agency-gurugram" },
              { label: "Website Development Company", href: "/website-development-company-delhi-ncr" },
              { label: "Complete SEO Guide 2026 - Free Blog", href: "/blog/complete-seo-guide-2026" },
              { label: "Top 5 SEO Reasons for Gurugram Business", href: "/blog/gurugram-business-seo-guide-2026" },
              { label: "View SEO Pricing Plans", href: "/pricing?category=seo-retainers" }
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
            title="Common SEO questions from Gurugram businesses"
            description="Honest answers about timelines, pricing, and what SEO can and can't do."
          />
          <FAQAccordion items={faqs} />
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink-900 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-4">FREE SEO AUDIT</p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
            Find out why your website isn&apos;t ranking on Google
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            We will audit your Gurugram business website for free - checking technical issues, keyword gaps, and competitor rankings. No commitment. Just actionable insights.
          </p>
          <div className="mt-8">
            <PrimaryLink href="/contact#lead-form">Get Your Free SEO Audit →</PrimaryLink>
          </div>
          <p className="mt-4 text-xs text-slate-400">📍 Sector 39, Gurugram · {siteConfig.phone}</p>
        </Container>
      </section>
    </div>
  );
}

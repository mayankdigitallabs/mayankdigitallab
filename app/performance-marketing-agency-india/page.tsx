import type { Metadata } from "next";
import Link from "next/link";
import { Target, TrendingUp, BarChart3, Zap, Repeat, LineChart } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { FAQItem } from "@/lib/types";
import { siteConfig } from "@/data/site";
import { PageBanner, BannerContactRight } from "@/components/ui/PageBanner";

const description =
  "Performance marketing agency in India running Google Ads, Meta Ads and landing pages tied to leads, sales and ROAS. Pay for outcomes you can measure weekly.";

export const metadata: Metadata = {
  title: "Performance Marketing Agency India",
  description,
  keywords: [
    "performance marketing agency india",
    "performance marketing companies",
    "performance marketing agency",
    "performance marketing services",
    "performance marketing consulting",
    "performance marketing agency gurgaon",
    "roas focused marketing agency"
  ],
  alternates: { canonical: "/performance-marketing-agency-india" },
  openGraph: {
    title: "Performance Marketing Agency in India | Mayank Digital Labs",
    description,
    url: `${siteConfig.domain}/performance-marketing-agency-india`,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Performance Marketing Agency in India | Mayank Digital Labs",
    description
  }
};

const services = [
  {
    icon: Target,
    title: "Google Ads and Performance Max",
    description:
      "Search, Shopping and Performance Max campaigns built around the conversions that matter to you: calls, leads, bookings or sales."
  },
  {
    icon: TrendingUp,
    title: "Meta Ads for Lead Gen and D2C",
    description:
      "Facebook and Instagram campaigns with tested creatives, Pixel and Conversions API setup, and audiences built from your own customer data."
  },
  {
    icon: Zap,
    title: "Landing Page CRO",
    description:
      "Dedicated landing pages and A/B tests that raise conversion rate, so the same ad budget brings more leads."
  },
  {
    icon: BarChart3,
    title: "Tracking and Attribution",
    description:
      "GA4, Google Ads and Meta conversion tracking set up correctly, so every campaign is judged on cost per lead and ROAS, not clicks."
  },
  {
    icon: Repeat,
    title: "Remarketing and Email Follow-up",
    description:
      "Remarketing ads plus automated email and WhatsApp follow-ups bring back visitors who did not convert the first time."
  },
  {
    icon: LineChart,
    title: "Weekly Performance Reports",
    description:
      "Spend, leads, cost per lead, ROAS and next tests every week, in plain language with no vanity metrics."
  }
];

const faqs: FAQItem[] = [
  {
    question: "What is performance marketing?",
    answer:
      "Performance marketing is digital advertising where success is measured by specific results such as leads, sales or app installs, not reach or impressions. Campaigns on Google, Meta and other platforms are optimised continuously against cost per lead or return on ad spend (ROAS)."
  },
  {
    question: "How is performance marketing different from digital marketing?",
    answer:
      "Digital marketing covers every online channel, including SEO, content and social media brand building. Performance marketing is the paid part of that mix, where every campaign is tied to a measurable conversion and budget moves to whatever brings the lowest cost per result."
  },
  {
    question: "How much does a performance marketing agency in India charge?",
    answer:
      "Our management fee starts at INR 9,999 a month for ad spend up to INR 40,000, and INR 19,999 a month for spend up to INR 1,00,000. Your ad budget is paid directly to Google or Meta. Larger accounts are quoted on scope."
  },
  {
    question: "How long before performance marketing shows results?",
    answer:
      "Campaigns can bring leads in the first week after launch. Most accounts need 4 to 8 weeks of testing creatives, audiences and landing pages before cost per lead and ROAS become stable and predictable."
  },
  {
    question: "Which businesses are a good fit for performance marketing?",
    answer:
      "Businesses with a clear conversion action and enough margin to pay for each customer: D2C brands, e-commerce stores, real estate, coaching institutes, clinics and B2B service firms. We check fit on a free strategy call before taking any budget."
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
  name: "Performance Marketing in India",
  serviceType: "Performance Marketing",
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
  areaServed: ["India", "Delhi NCR", "Worldwide"]
};

export default function PerformanceMarketingAgencyIndiaPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <PageBanner
        image="https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=1400"
        imageAlt="Performance marketing agency in India reviewing ad campaign analytics"
        label="PERFORMANCE MARKETING · INDIA"
        heading={<>Performance marketing<br />agency in India<br /><span style={{ color: "#d4820a" }}>built on ROAS.</span></>}
        subtitle="Google Ads, Meta Ads, landing pages and tracking run as one system, judged every week on leads, sales and return on ad spend."
        right={<BannerContactRight />}
      />

      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="What It Means"
            title="What a performance marketing agency actually does"
            description="Performance marketing is paid advertising measured by results: leads, sales and ROAS, not impressions."
          />
          <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-600 leading-relaxed space-y-4">
            <p>
              A <strong>performance marketing agency</strong> runs your paid campaigns against a target you agree on up front, such as cost per lead or return on ad spend. Budget moves every week toward the ads, audiences and pages that hit that target, and away from the ones that do not.
            </p>
            <p>
              That only works when tracking is right. Before scaling spend, we make sure every call, form, WhatsApp click and purchase is recorded in GA4, Google Ads and Meta, so decisions come from real conversion data.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="Performance marketing services we run"
            description="Every channel tied to one goal: more customers for the same spend."
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-ink-900">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Our Process"
            title="How we run performance campaigns"
            description="Measure first, then test, then scale what works."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { step: "01", title: "Goal and Tracking Audit", detail: "We agree a target cost per lead or ROAS, then fix tracking so every conversion is counted correctly." },
              { step: "02", title: "Channel and Offer Plan", detail: "We pick the channels and offers most likely to hit your target, and set test budgets for each." },
              { step: "03", title: "Launch and Test", detail: "Ads, audiences and landing pages go live with structured tests, so we learn what works within weeks." },
              { step: "04", title: "Scale What Works", detail: "Budget moves to the winners every week, and the weekly report shows exactly why." }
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

      <section className="bg-white py-12 sm:py-14">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="Related Services" title="Services that work with performance marketing" />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "PPC Company in India", href: "/ppc-company-india" },
              { label: "Google Ads Agency in Gurgaon", href: "/google-ads-agency-gurugram" },
              { label: "Digital Marketing Agency in Gurgaon", href: "/digital-marketing-agency-gurugram" },
              { label: "Ads Management Pricing", href: "/pricing?category=ads-management" },
              { label: "Google Ads vs Meta Ads in India", href: "/blog/google-ads-vs-meta-ads-india-2026" },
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

      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="Performance marketing questions" description="Straight answers on cost, timelines and fit." />
          <FAQAccordion items={faqs} />
        </Container>
      </section>

      <section className="bg-ink-900 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-4">FREE STRATEGY CALL</p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">Tell us your target cost per lead</h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            On a free 30-minute call we review your current ads and tracking, and tell you honestly whether your target is realistic and how we would reach it.
          </p>
          <div className="mt-8">
            <PrimaryLink href="/contact#lead-form">Book Free Strategy Call →</PrimaryLink>
          </div>
          <p className="mt-4 text-xs text-slate-400">📍 Sector 39, Gurugram · {siteConfig.phone}</p>
        </Container>
      </section>
    </div>
  );
}

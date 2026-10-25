import type { Metadata } from "next";
import Link from "next/link";
import { Search, Target, TrendingUp, BarChart3, Zap, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { FAQItem } from "@/lib/types";
import { siteConfig } from "@/data/site";
import { PageBanner, BannerContactRight } from "@/components/ui/PageBanner";

const description =
  "PPC company in India for Google Ads, Bing and Meta pay-per-click campaigns. We cut wasted spend and lower your cost per lead. Plans from INR 9,999 a month.";

export const metadata: Metadata = {
  title: "PPC Company in India: Pay Per Click",
  description,
  keywords: [
    "ppc company in india",
    "ppc services in india",
    "ppc agency in india",
    "pay per click company in india",
    "pay per click advertising in india",
    "ppc companies",
    "pay per click companies",
    "google ads management india"
  ],
  alternates: { canonical: "/ppc-company-india" },
  openGraph: {
    title: "PPC Company in India | Mayank Digital Labs",
    description,
    url: `${siteConfig.domain}/ppc-company-india`,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "PPC Company in India | Mayank Digital Labs",
    description
  }
};

const ppcServices = [
  {
    icon: Search,
    title: "Google Search Ads",
    description:
      "Appear at the top of Google when buyers search for your service. Tight match types and negative keywords keep spend on searches that can actually convert."
  },
  {
    icon: Target,
    title: "Performance Max and Shopping",
    description:
      "Product feeds, asset groups and audience signals set up properly so Google's automated campaigns spend on buyers, not just impressions."
  },
  {
    icon: TrendingUp,
    title: "Meta and Bing PPC",
    description:
      "Facebook, Instagram and Microsoft Ads run alongside Google so you reach buyers on every platform they use, with one report covering all of them."
  },
  {
    icon: BarChart3,
    title: "Conversion Tracking",
    description:
      "Calls, form fills, WhatsApp clicks and purchases tracked in GA4 and Google Ads, so every rupee is measured against leads and sales."
  },
  {
    icon: Zap,
    title: "Landing Pages That Convert",
    description:
      "Paid clicks are wasted on a slow or confusing page. We fix or build landing pages matched to each ad group to raise your conversion rate."
  },
  {
    icon: ShieldCheck,
    title: "Weekly Reporting",
    description:
      "Spend, clicks, conversions and cost per lead every week, plus a monthly review with what we changed and what we will test next."
  }
];

const plans = [
  { name: "Starter", spend: "Ad spend up to INR 40,000/month", fee: "INR 9,999/month" },
  { name: "Growth", spend: "Ad spend up to INR 1,00,000/month", fee: "INR 19,999/month" },
  { name: "Performance Partner", spend: "Ad spend above INR 1,00,000/month", fee: "INR 29,999+/month" }
];

const faqs: FAQItem[] = [
  {
    question: "What does a PPC company in India charge?",
    answer:
      "Most PPC companies in India charge a monthly management fee, either fixed or 10 to 20 percent of ad spend. Our fee starts at INR 9,999 a month for ad spend up to INR 40,000, and your ad budget is paid directly to Google or Meta, not to us."
  },
  {
    question: "What is pay per click advertising?",
    answer:
      "Pay per click (PPC) advertising is a model where you pay only when someone clicks your ad. Google Ads, Microsoft Ads and Meta Ads all work this way, which makes PPC one of the fastest ways to get qualified leads while SEO builds over time."
  },
  {
    question: "How soon will PPC campaigns bring leads?",
    answer:
      "Campaigns usually go live within 3 to 7 business days after account access and tracking setup. Leads can start in the first week, but expect 4 to 6 weeks of testing before cost per lead settles at a stable level."
  },
  {
    question: "Can you take over our existing Google Ads account?",
    answer:
      "Yes. We start with a free audit of your current account to find wasted spend, weak keywords and tracking gaps, then rebuild or optimise it. You keep full ownership of the account at all times."
  },
  {
    question: "Do you work with businesses outside Delhi NCR?",
    answer:
      "Yes. We run PPC campaigns for businesses across India and abroad. Our team is based in Gurgaon (Gurugram), and all work, reporting and calls happen online, so location does not limit results."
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
  name: "PPC Management in India",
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
  areaServed: ["India", "Delhi NCR", "Worldwide"],
  offers: { "@type": "Offer", priceCurrency: "INR", price: "9999", description: "Starter PPC management, monthly" }
};

export default function PpcCompanyIndiaPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <PageBanner
        image="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1400&q=80"
        imageAlt="PPC company in India managing pay per click campaigns"
        label="PPC · PAY PER CLICK · INDIA"
        heading={<>PPC company in India<br />that lowers your<br /><span style={{ color: "#d4820a" }}>cost per lead.</span></>}
        subtitle="Google Ads, Performance Max, Meta and Bing pay per click campaigns for Indian businesses, managed by one team with weekly reporting."
        right={<BannerContactRight />}
      />

      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="What is PPC"
            title="Pay per click advertising in India, explained"
            description="PPC means you pay only when someone clicks your ad, so every rupee goes toward a visit from a person who searched for what you sell."
          />
          <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-600 leading-relaxed space-y-4">
            <p>
              A <strong>PPC company</strong> plans, builds and runs your pay per click campaigns on Google, Microsoft and Meta. The job is not just launching ads. It is choosing the right keywords, blocking irrelevant searches, writing ads people click, and sending that traffic to a page that converts.
            </p>
            <p>
              Poorly structured accounts commonly waste a large share of their budget on broad or irrelevant searches. We set up match types, negative keyword lists, ad extensions and conversion tracking first, so you can see which keywords bring leads and which only bring clicks.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="PPC Services"
            title="PPC services included in every plan"
            description="Full pay per click management, from account setup to weekly optimisation."
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {ppcServices.map((service) => {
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
            eyebrow="Pricing"
            title="PPC management pricing in India"
            description="A fixed monthly management fee. Your ad budget is paid directly to Google or Meta."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {plans.map((p) => (
              <article key={p.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-lg font-semibold text-ink-900">{p.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.spend}</p>
                <p className="mt-3 text-base font-semibold text-brand-700">{p.fee}</p>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Full inclusions on the <Link href="/pricing?category=ads-management" className="text-brand-700 underline">ads management pricing page</Link>.
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Our Process"
            title="How we run PPC campaigns"
            description="A clear four-step process so campaigns go live fast and improve every week."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { step: "01", title: "Free Account Audit", detail: "We review spend, search terms, Quality Scores and tracking on your current account, or map the opportunity if you are starting fresh." },
              { step: "02", title: "Keyword and Competitor Research", detail: "We find the searches your buyers use, check what competitors bid on, and estimate realistic cost per click for your budget." },
              { step: "03", title: "Build and Tracking Setup", detail: "Campaigns, ad groups, ads, negative keywords and full conversion tracking in GA4 and Google Ads before a rupee is spent." },
              { step: "04", title: "Launch and Weekly Optimisation", detail: "We adjust bids, pause wasted keywords, test new ads and landing pages, and report results every week." }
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

      <section className="py-12 sm:py-14">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="Related Services" title="Pair PPC with SEO and performance marketing" />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "Google Ads Agency in Gurgaon", href: "/google-ads-agency-gurugram" },
              { label: "Performance Marketing Agency India", href: "/performance-marketing-agency-india" },
              { label: "SEO Company in Gurgaon", href: "/seo-agency-gurugram" },
              { label: "Google Ads Budget Guide India", href: "/blog/google-ads-budget-guide-india-2026" },
              { label: "SEO vs Google Ads: Which Is Better?", href: "/blog/seo-vs-google-ads-which-is-better-2026" },
              { label: "Book Free PPC Audit", href: "/contact#lead-form" }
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

      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="PPC questions from Indian businesses" description="Straight answers on cost, timelines and ownership." />
          <FAQAccordion items={faqs} />
        </Container>
      </section>

      <section className="bg-ink-900 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-4">FREE PPC AUDIT</p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">See where your ad budget is leaking</h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Share access to your Google Ads account and we will show you the wasted spend, weak keywords and tracking gaps, with a fix plan. No commitment.
          </p>
          <div className="mt-8">
            <PrimaryLink href="/contact#lead-form">Get Your Free PPC Audit →</PrimaryLink>
          </div>
          <p className="mt-4 text-xs text-slate-400">📍 Sector 39, Gurugram · {siteConfig.phone}</p>
        </Container>
      </section>
    </div>
  );
}

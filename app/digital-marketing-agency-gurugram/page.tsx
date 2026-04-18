import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { FAQItem } from "@/lib/types";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Gurugram — SEO, Google Ads & AI Automation | Mayank Digital Labs",
  description:
    "Top digital marketing agency in Gurugram. Mayank Digital Labs offers SEO, Google Ads, Meta Ads, website development, and AI automation for Gurugram businesses. Free strategy call.",
  keywords: [
    "digital marketing agency gurugram",
    "digital marketing company gurgaon",
    "seo agency gurugram",
    "google ads agency gurugram",
    "social media marketing agency gurugram",
    "performance marketing agency gurugram",
    "lead generation agency gurugram",
    "website development company gurugram",
    "ai automation agency gurugram",
    "digital marketing agency near me gurugram"
  ],
  alternates: {
    canonical: "/digital-marketing-agency-gurugram"
  },
  openGraph: {
    title: "Digital Marketing Agency in Gurugram | Mayank Digital Labs",
    description:
      "SEO, Google Ads, Meta Ads, website development, and AI automation for Gurugram businesses. Free strategy call — response within 24 hours.",
    url: `${siteConfig.domain}/digital-marketing-agency-gurugram`,
    type: "website",
    locale: "en_US"
  }
};

const highlightPoints = [
  "Local-market strategy built for Gurugram customer behavior",
  "SEO + paid ads + website CRO under one execution team",
  "Weekly reporting with clear lead and pipeline metrics",
  "Fast implementation with conversion-first assets",
  "Transparent pricing in INR and USD — no hidden charges",
  "AI automation to reduce manual follow-up and speed up sales"
];

const servicesOffered = [
  {
    title: "SEO Services in Gurugram",
    description:
      "Rank higher on Google for keywords your Gurugram customers are searching. We cover technical SEO, on-page optimization, local SEO, content strategy, and link building.",
    href: "/seo-agency-gurugram"
  },
  {
    title: "Google Ads Management",
    description:
      "We run Search, Display, and Performance Max campaigns on Google — targeting high-intent Gurugram buyers and optimizing for lowest cost-per-lead.",
    href: "/google-ads-agency-gurugram"
  },
  {
    title: "Meta Ads (Facebook & Instagram)",
    description:
      "Reach your ideal customer in Gurugram and beyond with targeted Facebook and Instagram ad campaigns focused on lead generation and conversion.",
    href: "/services#performance-ads"
  },
  {
    title: "Website Development",
    description:
      "Fast, mobile-first websites built to convert visitors into leads. From landing pages to full business websites — designed for Gurugram and global audiences.",
    href: "/website-development-company-delhi-ncr"
  },
  {
    title: "AI Agent Automation",
    description:
      "Automate lead follow-up, WhatsApp responses, CRM updates, and appointment booking using AI agents — saving your team hours every week.",
    href: "/ai-agent-automation-services"
  },
  {
    title: "Social Media Marketing",
    description:
      "Build brand presence on Instagram and LinkedIn with consistent content, engagement campaigns, and platform-specific growth strategies.",
    href: "/services#seo-services"
  }
];

const whyGurugram = [
  {
    stat: "6+ Years",
    label: "Experience in digital marketing",
    detail: "We have helped startups, real estate firms, coaching brands, and local service businesses in Gurugram grow their digital revenue."
  },
  {
    stat: "INR + USD",
    label: "Transparent dual-currency pricing",
    detail: "All plans are listed in both INR and USD. No surprise charges — what you see on the pricing page is what you pay."
  },
  {
    stat: "24 hrs",
    label: "Response time guarantee",
    detail: "After you submit the strategy call form, we respond within 24 hours with a preliminary growth assessment."
  },
  {
    stat: "All-in-One",
    label: "One agency for all channels",
    detail: "Website, SEO, ads, social, email, and AI automation — all managed under one team so strategy and execution stay aligned."
  }
];

const industries = [
  "Real Estate & Property",
  "Coaching & EdTech",
  "E-commerce & Retail",
  "Healthcare & Clinics",
  "Professional Services",
  "Restaurants & Food Brands",
  "IT & SaaS Startups",
  "Interior Design & Home Services"
];

const faqs: FAQItem[] = [
  {
    question: "Do you work only in Gurugram or all NCR?",
    answer:
      "We work across Gurugram, Delhi, Noida, and wider NCR. This page focuses on Gurugram-specific execution and positioning."
  },
  {
    question: "Which channels are best for Gurugram businesses?",
    answer:
      "Most brands in Gurugram benefit from a mix of local SEO, Google Search Ads, remarketing, and high-conversion landing pages."
  },
  {
    question: "How soon can we start campaigns?",
    answer:
      "After kickoff and account access, we can usually start within 3-5 business days depending on the campaign scope."
  },
  {
    question: "Can you handle both website and marketing?",
    answer:
      "Yes. We manage website design/development, SEO, ads, social media, and automation so strategy and execution stay aligned."
  }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer
    }
  }))
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Mayank Digital Labs",
  description: "Digital marketing agency in Gurugram offering SEO, Google Ads, Meta Ads, website development, and AI automation.",
  url: `${siteConfig.domain}/digital-marketing-agency-gurugram`,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: "122022",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.4595,
    longitude: 77.0266
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00"
    }
  ],
  priceRange: "₹₹",
  areaServed: ["Gurugram", "Gurgaon", "Delhi NCR", "Noida", "Worldwide"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Marketing Services",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SEO Services in Gurugram" },
      { "@type": "ListItem", position: 2, name: "Google Ads Management Gurugram" },
      { "@type": "ListItem", position: 3, name: "Meta Ads Facebook Instagram Gurugram" },
      { "@type": "ListItem", position: 4, name: "Website Development Gurugram" },
      { "@type": "ListItem", position: 5, name: "AI Agent Automation Gurugram" }
    ]
  }
};

export default function DigitalMarketingAgencyGurugramPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />

      {/* Hero */}
      <section className="bg-ink-900 pb-16 pt-20 text-white sm:pt-24">
        <Container className="max-w-4xl">
          <p className="mb-4 inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">
            Gurugram · Delhi NCR
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            Digital Marketing Agency in Gurugram
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
            <strong className="text-white">Mayank Digital Labs</strong> is a digital marketing agency in Gurugram helping local businesses and startups grow through SEO, Google Ads, Meta Ads, conversion-optimised websites, and AI automation workflows. We are based in Sector 39, Gurugram, and serve clients across Delhi NCR and worldwide.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PrimaryLink href="/contact#lead-form">Book Free Strategy Call</PrimaryLink>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-full border border-slate-400 px-6 py-3 text-sm font-semibold text-white transition hover:border-brand-300 hover:text-brand-200"
            >
              View Pricing
            </Link>
          </div>
          <p className="mt-4 text-xs text-slate-400">
            📍 Sector 39, Gurugram, Haryana 122022 · {siteConfig.phone}
          </p>
        </Container>
      </section>

      {/* Why Us */}
      <section className="py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <SectionHeading
              eyebrow="Why Mayank Digital Labs"
              title="Built for local demand capture and conversion"
              description="We combine channel strategy with landing-page quality so your lead flow is both consistent and profitable."
            />
            <ul className="space-y-2 text-sm text-slate-600 sm:text-base">
              {highlightPoints.map((point) => (
                <li key={point} className="flex gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <PrimaryLink href="/about">Learn About Our Process</PrimaryLink>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <SectionHeading
              eyebrow="Our Numbers"
              title="Proven track record in Gurugram"
              description="Real metrics from real client engagements across Gurugram, Noida, and Delhi NCR."
            />
            <div className="grid grid-cols-2 gap-4">
              {whyGurugram.map((item) => (
                <div key={item.stat} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <p className="text-2xl font-bold text-brand-600">{item.stat}</p>
                  <p className="mt-1 text-xs font-semibold text-ink-900">{item.label}</p>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Our Services"
            title="Digital marketing services for Gurugram businesses"
            description="From SEO to AI automation — everything under one roof so your marketing stays aligned."
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {servicesOffered.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
              >
                <h2 className="text-lg font-semibold text-ink-900 group-hover:text-brand-700">{service.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                <p className="mt-3 text-xs font-semibold text-brand-600">Learn more →</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Industries We Serve"
            title="We work with Gurugram businesses across all sectors"
            description="Our team has experience running campaigns in these industries across Gurugram, Delhi NCR, and globally."
          />
          <div className="flex flex-wrap gap-3">
            {industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm font-medium text-brand-800"
              >
                {industry}
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-600 max-w-2xl">
            Not sure if we cover your industry? <Link href="/contact#lead-form" className="text-brand-600 underline underline-offset-2 hover:text-brand-800">Send us a message</Link> — we respond within 24 hours with an honest assessment.
          </p>
        </Container>
      </section>

      {/* How We Work */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Our Process"
            title="How we start working with Gurugram businesses"
            description="A simple 4-step onboarding process so you know exactly what to expect from day one."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                step: "01",
                title: "Free Strategy Call",
                detail: "We discuss your current marketing, business goals, and target customers. No commitment required."
              },
              {
                step: "02",
                title: "Audit & Roadmap",
                detail: "We audit your website, existing channels, and competition — then send a custom growth roadmap."
              },
              {
                step: "03",
                title: "Campaign Setup",
                detail: "We build the campaigns, creatives, and landing pages. Most campaigns go live within 5–10 business days."
              },
              {
                step: "04",
                title: "Weekly Reporting",
                detail: "You receive weekly reports with leads, ad spend, conversions, and next-step recommendations."
              }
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

      {/* Comparison with freelancers */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Agency vs Freelancer"
            title="Why hire a digital marketing agency in Gurugram instead of a freelancer?"
            description="Both have merits — here is an honest comparison to help you decide."
          />
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-ink-900 text-white">
                  <th className="text-left p-3 font-semibold rounded-tl-xl">Criteria</th>
                  <th className="text-left p-3 font-semibold text-brand-200">Mayank Digital Labs</th>
                  <th className="text-left p-3 font-semibold rounded-tr-xl">Typical Freelancer</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Full-funnel strategy", "✅ SEO + Ads + Website + AI", "❌ Usually one channel only"],
                  ["Reporting & accountability", "✅ Weekly structured reports", "⚠️ Varies by individual"],
                  ["AI automation support", "✅ Included in packages", "❌ Rare capability"],
                  ["Scalability", "✅ Scale up/down anytime", "⚠️ Bandwidth-limited"],
                  ["Pricing transparency", "✅ Published INR + USD pricing", "⚠️ Often varies by project"],
                  ["Response time", "✅ 24-hour guarantee", "⚠️ Often slower"]
                ].map(([criteria, us, them], i) => (
                  <tr key={criteria} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="p-3 font-medium text-ink-900 border border-slate-100">{criteria}</td>
                    <td className="p-3 text-slate-700 border border-slate-100">{us}</td>
                    <td className="p-3 text-slate-500 border border-slate-100">{them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Related blog links */}
      <section className="bg-white py-12 sm:py-14">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Learn More"
            title="Free guides for Gurugram business owners"
            description="Read our practical guides on SEO, digital marketing, and AI automation — written for local businesses."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "Top 5 Reasons Your Gurugram Business Needs SEO in 2026", href: "/blog/gurugram-business-seo-guide-2026" },
              { label: "Website Cost in Gurugram 2025 — Real Price Breakdown", href: "/blog/website-cost-gurugram-2025" },
              { label: "Website vs Instagram Page — Which is Better for Business?", href: "/blog/website-vs-instagram-page-business-2026" },
              { label: "Complete SEO Guide 2026 — How to Rank #1 on Google", href: "/blog/complete-seo-guide-2026" }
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
            title="Questions from Gurugram business owners"
            description="Quick answers before we start execution."
          />
          <FAQAccordion items={faqs} />
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink-900 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-4">MAYANK DIGITAL LABS · GURUGRAM</p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
            Ready to grow your Gurugram business with digital marketing?
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Book a free 30-minute strategy call. We will review your current marketing, identify quick-win opportunities, and share a practical roadmap — no commitment required.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PrimaryLink href="/contact#lead-form">Book Free Strategy Call →</PrimaryLink>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-full border border-slate-500 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-brand-300 hover:text-brand-200"
            >
              View Pricing Plans
            </Link>
          </div>
          <p className="mt-4 text-xs text-slate-400">📍 Sector 39, Gurugram · {siteConfig.phone} · {siteConfig.email}</p>
        </Container>
      </section>
    </div>
  );
}


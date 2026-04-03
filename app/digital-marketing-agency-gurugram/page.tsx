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
  title: "Digital Marketing Agency in Gurugram",
  description:
    "Mayank Digital Labs is a digital marketing agency in Gurugram helping businesses grow through SEO, Google Ads, Meta Ads, social media, websites, and AI automation.",
  keywords: [
    "digital marketing agency gurugram",
    "digital marketing company gurgaon",
    "seo agency gurugram",
    "google ads agency gurugram",
    "social media marketing agency gurugram",
    "performance marketing agency gurugram",
    "lead generation agency gurugram",
    "digital marketing agency near me"
  ],
  alternates: {
    canonical: "/digital-marketing-agency-gurugram"
  },
  openGraph: {
    title: "Digital Marketing Agency in Gurugram | Mayank Digital Labs",
    description:
      "SEO, paid ads, social media, websites, and AI automation services for growth-focused businesses in Gurugram.",
    url: `${siteConfig.domain}/digital-marketing-agency-gurugram`,
    type: "website"
  }
};

const highlightPoints = [
  "Local-market strategy for Gurugram customer behavior",
  "SEO + paid ads + website CRO under one execution team",
  "Weekly reporting with clear lead and pipeline metrics",
  "Fast implementation with conversion-first assets"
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

export default function DigitalMarketingAgencyGurugramPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="bg-ink-900 pb-16 pt-20 text-white sm:pt-24">
        <Container className="max-w-4xl">
          <p className="mb-4 inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">
            Gurugram
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            Digital Marketing Agency in Gurugram
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
            We help Gurugram businesses generate qualified leads and revenue using SEO, Google Ads, Meta Ads,
            social media execution, conversion-focused websites, and AI automation workflows.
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
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <SectionHeading
              eyebrow="Why Us"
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
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <SectionHeading
              eyebrow="Popular Services"
              title="Most requested in Gurugram"
              description="Start with one service or combine channels for stronger growth compounding."
            />
            <div className="grid gap-3">
              {[
                { label: "SEO Services", href: "/services#seo-services" },
                { label: "Google & Meta Ads", href: "/services#performance-ads" },
                { label: "Website Development", href: "/services#website-design-development" },
                { label: "AI Agent Automation", href: "/ai-agent-automation-services" }
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-brand-300 hover:text-brand-700"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </article>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions from Gurugram business owners"
            description="Quick answers before we start execution."
          />
          <FAQAccordion items={faqs} />
        </Container>
      </section>
    </div>
  );
}


import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageBanner, BannerContactRight } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { FAQItem } from "@/lib/types";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Website Design & Development Delhi NCR",
  description:
    "Website development company in Delhi NCR and Gurgaon. We build fast, SEO-ready business sites, landing pages and e-commerce stores that convert. Get a quote.",
  keywords: [
    "website development company delhi ncr",
    "website development company in gurgaon",
    "website designing company in gurgaon",
    "web design company gurgaon",
    "ecommerce website development company",
    "website design company delhi",
    "web development company noida",
    "business website development gurugram",
    "landing page design service delhi ncr",
    "conversion focused website design",
    "website development company near me"
  ],
  alternates: {
    canonical: "/website-development-company-delhi-ncr"
  },
  openGraph: {
    title: "Website Development Company Delhi NCR | Mayank Digital Labs",
    description:
      "Conversion-focused website development for Delhi NCR businesses with SEO-ready architecture and lead capture optimization.",
    url: `${siteConfig.domain}/website-development-company-delhi-ncr`,
    type: "website"
  }
};

const highlights = [
  "Custom website UI/UX mapped to your lead journey",
  "Fast, responsive build for mobile-first users",
  "SEO-ready architecture with clean on-page setup",
  "Conversion-driven CTAs, forms, and trust sections"
];

const faqs: FAQItem[] = [
  {
    question: "Do you build websites for Delhi, Noida, and Gurugram businesses?",
    answer:
      "Yes. We work across Delhi NCR and customize website structure and messaging based on local customer intent."
  },
  {
    question: "How long does a business website project take?",
    answer:
      "Typical website projects take 2-6 weeks depending on page count, integrations, and revision cycles."
  },
  {
    question: "Will my website be SEO-friendly from day one?",
    answer:
      "Yes. We include technical SEO basics, metadata structure, and clean internal linking in the core build."
  },
  {
    question: "Can you manage SEO and ads after website launch?",
    answer:
      "Yes. We can continue with SEO, Google Ads, Meta Ads, and conversion optimization as a growth retainer."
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

export default function WebsiteDevelopmentCompanyDelhiNCRPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <PageBanner
        image="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Website development company in Delhi NCR - Mayank Digital Labs"
        label="WEB DEVELOPMENT · DELHI NCR"
        heading={<>Website development<br />company in Delhi NCR<br />that <span style={{ color: "#d4820a" }}>ranks and converts.</span></>}
        subtitle="Next.js, WordPress, and Shopify websites for Delhi NCR and Gurgaon businesses - fast, SEO-optimised, and built for conversions."
        right={<BannerContactRight />}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <SectionHeading
              eyebrow="What You Get"
              title="A website built for leads, not just looks"
              description="We align design, content, and CTAs to your sales goals so the site performs as a growth asset."
            />
            <ul className="space-y-2 text-sm text-slate-600 sm:text-base">
              {highlights.map((point) => (
                <li key={point} className="flex gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <SectionHeading
              eyebrow="Next Step"
              title="Pair your site with SEO and ads"
              description="Best outcomes usually come from combining website build with post-launch traffic channels."
            />
            <div className="grid gap-3">
              {[
                { label: "SEO Services", href: "/services#seo-services" },
                { label: "Google & Meta Ads", href: "/services#performance-ads" },
                { label: "UI/UX Design Services", href: "/ui-ux-design-services" },
                { label: "Pricing Packages", href: "/pricing?category=website-packages" }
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
            title="Website development questions in Delhi NCR"
            description="Answers to common questions before kickoff."
          />
          <FAQAccordion items={faqs} />
        </Container>
      </section>
    </div>
  );
}


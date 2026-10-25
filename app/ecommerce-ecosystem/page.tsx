import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FAQAccordion } from "@/components/FAQAccordion";
import { MarketplaceCards } from "@/components/EcommerceEcosystemSection";
import { LeadForm } from "@/components/forms/LeadForm";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageBanner, BannerContactRight } from "@/components/ui/PageBanner";
import {
  addOns,
  caseStudies,
  commonResponsibilities,
  ecommerceHeroImage,
  hubFaqs,
  marketplaces,
  processSteps,
  reportMetrics,
  servicePackages
} from "@/data/ecommerce";
import { defaultOgImage, siteConfig } from "@/data/site";

const url = `${siteConfig.domain}/ecommerce-ecosystem`;
const description =
  "Marketplace account management for Amazon, Flipkart, Myntra, Nike and Tira. One team, one dashboard and one monthly report. Get a free account audit today.";

export const metadata: Metadata = {
  title: "E-commerce Marketplace Management",
  description,
  keywords: [
    "marketplace account management",
    "amazon account management services",
    "flipkart seller account management",
    "myntra brand management",
    "ecommerce marketplace management india"
  ],
  alternates: { canonical: url },
  openGraph: {
    images: [defaultOgImage],
    title: "E-commerce Marketplace Management in India",
    description,
    url,
    siteName: siteConfig.brandName,
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "E-commerce Marketplace Management in India",
    description
  }
};

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "E-commerce Marketplace Management",
      serviceType: "Marketplace account management",
      provider: { "@type": "Organization", name: siteConfig.brandName, url: siteConfig.domain },
      areaServed: "IN",
      url
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.domain}/` },
        { "@type": "ListItem", position: 2, name: "E-commerce Ecosystem", item: url }
      ]
    },
    {
      "@type": "FAQPage",
      mainEntity: hubFaqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer }
      }))
    }
  ]
};

const trust = [
  { value: "7+", label: "years in digital marketing" },
  { value: "12+", label: "countries served" },
  { value: `${marketplaces.length}`, label: "marketplaces supported" },
  { value: "1", label: "dashboard and monthly report" }
];

export default function EcommerceEcosystemPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />

      <PageBanner
        image={ecommerceHeroImage}
        imageAlt="E-commerce marketplace management for Amazon, Flipkart and Myntra sellers"
        label="E-COMMERCE ECOSYSTEM"
        heading={
          <>
            We run your brand
            <br />
            <span style={{ color: "#d4820a" }}>across every major</span>
            <br />
            marketplace.
          </>
        }
        subtitle="E-commerce marketplace management is one team handling your listings, ads, inventory and account health on Amazon, Flipkart, Myntra and more, with one dashboard and one monthly report."
        right={<BannerContactRight />}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Marketplaces"
            title="Pick a marketplace to see what we handle"
            description="Every page follows the same template, so you can compare scope, process and extras across platforms."
          />
          <MarketplaceCards />
          <p className="mt-4 text-xs text-slate-500">
            Amazon, Flipkart, Myntra, Nike and Tira are trademarks of their respective owners. Mayank Digital Labs is an
            independent agency and is not affiliated with them.
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="All-in-one"
            title="One team, one dashboard, one monthly report"
            description="Instead of a separate agency per marketplace, you get one accountable team and one view of sales, ad spend and account health."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {commonResponsibilities.map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <CheckCircle2 className="h-5 w-5 text-brand-600" />
                <h3 className="mt-3 text-lg font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Service Packages"
            title="Start small or hand over everything"
            description="Final scope and monthly fee depend on marketplaces, SKU count and ad spend. You get a fixed quote after the free account audit."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {servicePackages.map((plan) => (
              <article
                key={plan.badge}
                className={`rounded-3xl border bg-white p-6 shadow-sm ${
                  plan.featured ? "border-brand-300 ring-1 ring-brand-200" : "border-slate-200"
                }`}
              >
                <p className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-700">
                  {plan.badge}
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-ink-900">{plan.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{plan.summary}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {plan.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <h3 className="mt-12 text-xl font-semibold text-ink-900">Add-ons</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addOns.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-base font-semibold text-ink-900">{item.title}</p>
                <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Process"
            title="Onboard, set up, launch, optimize, report"
            description="The same five steps on every marketplace."
          />
          <ol className="grid gap-4 md:grid-cols-5">
            {processSteps.map((item) => (
              <li key={item.step} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-700">Step {item.step}</p>
                <p className="mt-2 text-lg font-semibold text-ink-900">{item.title}</p>
                <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Trust and Results"
            title="What you can check before you commit"
            description="We report openly. Here is what every monthly report covers, and where to see our past work."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((t) => (
              <div key={t.label} className="rounded-2xl border border-slate-200 bg-white p-5 text-center">
                <p className="font-heading text-4xl font-bold text-brand-600">{t.value}</p>
                <p className="mt-1 text-sm text-slate-600">{t.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-ink-900">Every monthly report includes</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {reportMetrics.map((m) => (
                  <li key={m} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-ink-900">Client results</h3>
              {caseStudies.length > 0 ? (
                <ul className="mt-3 space-y-4">
                  {caseStudies.map((c) => (
                    <li key={c.client}>
                      <p className="text-sm font-semibold text-ink-900">
                        {c.client} ({c.marketplace}): {c.result}
                      </p>
                      <p className="text-sm text-slate-600">{c.detail}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  See our D2C and e-commerce work in the portfolio, and read client feedback on the testimonials page.
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold text-brand-700">
                <Link href="/portfolio" className="inline-flex items-center gap-1 hover:underline">
                  Portfolio <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/testimonials" className="inline-flex items-center gap-1 hover:underline">
                  Testimonials <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions about marketplace management"
            description="Pricing, timelines and account ownership, answered up front."
          />
          <FAQAccordion items={hubFaqs} />
          <p className="mt-6 text-sm text-slate-600">
            Also see our{" "}
            <Link href="/services" className="font-semibold text-brand-700 hover:underline">
              full services
            </Link>
            ,{" "}
            <Link href="/blog/ecommerce-development-noida-2026" className="font-semibold text-brand-700 hover:underline">
              e-commerce development guide
            </Link>{" "}
            and{" "}
            <Link
              href="/blog/wordpress-vs-shopify-vs-custom-code-india-2026"
              className="font-semibold text-brand-700 hover:underline"
            >
              WordPress vs Shopify vs custom code
            </Link>
            .
          </p>
        </Container>
      </section>

      <section id="lead-form" className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="Free Account Audit"
              title="Which marketplaces do you need?"
              description="Tell us where you sell or want to sell. We reply with an audit and a fixed quote within 24 hours."
            />
            <LeadForm
              serviceOptions={[...marketplaces.map((m) => m.name), "Other"]}
              servicesLabel="Marketplaces you need"
              heading="Get a free account audit"
              description="Select the marketplaces you want managed and we will send an audit within 24 hours."
              submitLabel="Get a Free Account Audit"
            />
          </div>
        </Container>
      </section>
    </div>
  );
}

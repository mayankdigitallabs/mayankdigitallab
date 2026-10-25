import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FAQAccordion } from "@/components/FAQAccordion";
import { LeadForm } from "@/components/forms/LeadForm";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageBanner, BannerContactRight } from "@/components/ui/PageBanner";
import {
  caseStudies,
  commonResponsibilities,
  ecommerceHeroImage,
  getMarketplace,
  marketplaces,
  processSteps,
  reportMetrics
} from "@/data/ecommerce";
import { defaultOgImage, siteConfig } from "@/data/site";

type PageProps = { params: Promise<{ marketplace: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return marketplaces.map((m) => ({ marketplace: m.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { marketplace } = await params;
  const m = getMarketplace(marketplace);
  if (!m) return {};
  const url = `${siteConfig.domain}/ecommerce-ecosystem/${m.slug}`;
  return {
    title: m.metaTitle,
    description: m.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      images: [defaultOgImage],
      title: `${m.h1} in India`,
      description: m.metaDescription,
      url,
      siteName: siteConfig.brandName,
      type: "website",
      locale: "en_US"
    },
    twitter: {
      card: "summary_large_image",
      title: `${m.h1} in India`,
      description: m.metaDescription
    }
  };
}

export default async function MarketplacePage({ params }: PageProps) {
  const { marketplace } = await params;
  const m = getMarketplace(marketplace);
  if (!m) notFound();

  const url = `${siteConfig.domain}/ecommerce-ecosystem/${m.slug}`;
  const others = marketplaces.filter((o) => o.slug !== m.slug);
  const results = caseStudies.filter((c) => c.marketplace === m.name);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: m.h1,
        serviceType: `${m.name} account management`,
        provider: { "@type": "Organization", name: siteConfig.brandName, url: siteConfig.domain },
        areaServed: "IN",
        url
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.domain}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "E-commerce Ecosystem",
            item: `${siteConfig.domain}/ecommerce-ecosystem`
          },
          { "@type": "ListItem", position: 3, name: m.name, item: url }
        ]
      },
      {
        "@type": "FAQPage",
        mainEntity: m.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer }
        }))
      }
    ]
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />

      <PageBanner
        image={ecommerceHeroImage}
        imageAlt={`${m.name} marketplace management by Mayank Digital Labs`}
        label={`E-COMMERCE ECOSYSTEM / ${m.name.toUpperCase()}`}
        heading={m.h1}
        subtitle={m.intro}
        right={<BannerContactRight />}
      />

      <nav aria-label="Breadcrumb" className="border-b border-slate-200 bg-white py-3 text-xs text-slate-600">
        <Container>
          <Link href="/" className="hover:underline">Home</Link>
          <span aria-hidden="true"> › </span>
          <Link href="/ecommerce-ecosystem" className="hover:underline">E-commerce Ecosystem</Link>
          <span aria-hidden="true"> › </span>
          <span>{m.name}</span>
        </Container>
      </nav>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="What we handle"
            title={`${m.name} work, from setup to account health`}
            description="The same seven responsibilities on every marketplace, so nothing is left to chance."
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

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Platform extras" title={m.extrasHeading} />
          <div className="grid gap-5 md:grid-cols-2">
            {m.extras.map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{item.detail}</p>
              </article>
            ))}
          </div>
          {m.partnerProgram ? (
            <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-slate-700">
              Approval to sell or list on this channel is decided by the brand or platform, not by us. We prepare and run
              everything around it. {m.name} is a trademark of its owner and Mayank Digital Labs is not affiliated with it.
            </p>
          ) : null}
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Process"
            title="Onboard, set up, launch, optimize, report"
            description={`How a ${m.name} engagement runs from the first audit to the monthly review.`}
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

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Results"
            title={`How we report ${m.name} performance`}
            description="One monthly report, built from the numbers below."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <ul className="space-y-2 rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
              {reportMetrics.map((metric) => (
                <li key={metric} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{metric}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              {results.length > 0 ? (
                <ul className="space-y-4">
                  {results.map((c) => (
                    <li key={c.client}>
                      <p className="text-sm font-semibold text-ink-900">{c.client}: {c.result}</p>
                      <p className="text-sm text-slate-600">{c.detail}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm leading-relaxed text-slate-600">
                  See our e-commerce work in the{" "}
                  <Link href="/portfolio" className="font-semibold text-brand-700 hover:underline">portfolio</Link>{" "}
                  and client feedback on the{" "}
                  <Link href="/testimonials" className="font-semibold text-brand-700 hover:underline">testimonials</Link>{" "}
                  page.
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="FAQ" title={`${m.name} questions answered`} />
          <FAQAccordion items={m.faqs} />
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Also managed"
            title="Run more than one marketplace"
            description="Add another channel to the same team, dashboard and monthly report."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/ecommerce-ecosystem/${o.slug}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-300"
              >
                <p className="flex items-center justify-between text-base font-semibold text-ink-900">
                  {o.name}
                  <ArrowRight className="h-4 w-4 text-brand-600" />
                </p>
                <p className="mt-1 text-sm text-slate-600">{o.cardTagline}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-600">
            Related:{" "}
            <Link href="/ecommerce-ecosystem" className="font-semibold text-brand-700 hover:underline">
              E-commerce Ecosystem
            </Link>
            ,{" "}
            <Link href="/blog/ecommerce-development-noida-2026" className="font-semibold text-brand-700 hover:underline">
              e-commerce development guide
            </Link>
            ,{" "}
            <Link href="/services" className="font-semibold text-brand-700 hover:underline">
              all services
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
              title={`Get a free ${m.name} account audit`}
              description="Tell us which marketplaces you need. We reply within 24 hours with findings and a fixed quote."
            />
            <LeadForm
              serviceOptions={[m.name, ...others.map((o) => o.name), "Other"]}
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

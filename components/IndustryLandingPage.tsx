import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  Camera,
  CheckCircle2,
  Globe,
  Linkedin,
  MapPin,
  Megaphone,
  MessageCircle,
  Search,
  ShieldCheck,
  Star,
  TriangleAlert,
  Users,
  Video
} from "lucide-react";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StickyCallBar } from "@/components/ui/StickyCallBar";
import { PageBanner, BannerContactRight } from "@/components/ui/PageBanner";
import { siteConfig } from "@/data/site";
import { industryPackageTiers, type Industry, type IndustryIcon } from "@/data/industries";

const iconMap: Record<IndustryIcon, typeof Search> = {
  search: Search,
  map: MapPin,
  star: Star,
  whatsapp: MessageCircle,
  ads: Megaphone,
  website: Globe,
  social: Camera,
  video: Video,
  calendar: CalendarCheck,
  analytics: BarChart3,
  linkedin: Linkedin,
  users: Users,
  shield: ShieldCheck
};

export function industryMetadata(industry: Industry): Metadata {
  const url = `${siteConfig.domain}/${industry.slug}`;
  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    keywords: industry.keywords,
    alternates: {
      canonical: `/${industry.slug}`
    },
    openGraph: {
      title: industry.ogTitle,
      description: industry.metaDescription,
      url,
      siteName: "Mayank Digital Labs",
      type: "website",
      locale: "en_US",
      images: [{ url: industry.image, width: 1200, height: 630, alt: industry.imageAlt }]
    },
    twitter: {
      card: "summary_large_image",
      title: industry.ogTitle,
      description: industry.metaDescription,
      images: [industry.image]
    }
  };
}

export function IndustryLandingPage({ industry }: { industry: Industry }) {
  const url = `${siteConfig.domain}/${industry.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Digital Marketing for ${industry.name}`,
    serviceType: "Digital marketing, SEO, Google Ads, social media, and lead generation",
    url,
    audience: { "@type": "Audience", audienceType: industry.name },
    provider: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.domain,
      telephone: siteConfig.phone
    },
    areaServed: "India",
    offers: industryPackageTiers.map((tier, index) => ({
      "@type": "Offer",
      name: `${tier.name} for ${industry.name}`,
      description: `${tier.price}. ${industry.packagePoints[index].join(". ")}`
    }))
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: industry.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer }
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.domain}/` },
      { "@type": "ListItem", position: 2, name: "Industries", item: `${siteConfig.domain}/industries` },
      { "@type": "ListItem", position: 3, name: industry.name, item: url }
    ]
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <PageBanner
        image={industry.image}
        imageAlt={industry.imageAlt}
        label={industry.label}
        heading={
          <>
            {industry.heading[0]}
            <br />
            <span style={{ color: "#d4820a" }}>{industry.heading[1]}</span>
            <br />
            {industry.heading[2]}
          </>
        }
        subtitle={industry.subtitle}
        cta={
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact#lead-form"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              Get a Free Growth Plan
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              Call {siteConfig.phone}
            </a>
          </div>
        }
        right={<BannerContactRight />}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="The Problem"
            title={industry.problemsTitle}
            description={industry.intro}
          />
          <div className="grid gap-5 md:grid-cols-2">
            {industry.problems.map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <TriangleAlert className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-xl font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="What We Do"
            title={industry.servicesTitle}
            description="Each channel is set up for one job: turning people who are already searching into calls, WhatsApp chats, and bookings."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {industry.services.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <article
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-ink-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{item.description}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title={`Packages for ${industry.name.toLowerCase()}`}
            description="Transparent monthly pricing. Ad spend is paid directly to Google or Meta and is never marked up."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {industryPackageTiers.map((tier, index) => (
              <article
                key={tier.name}
                className={`rounded-3xl border bg-white p-6 shadow-sm ${
                  tier.featured ? "border-brand-300 ring-1 ring-brand-200" : "border-slate-200"
                }`}
              >
                <p className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-700">
                  {tier.badge}
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-ink-900">{tier.name}</h3>
                <p className="mt-4 text-base font-semibold text-brand-700">{tier.price}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">{tier.note}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {industry.packagePoints[index].map((point) => (
                    <li key={point} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Need a new website first? Business websites start at INR 24,999 one-time. See all plans on the{" "}
            <Link href="/pricing" className="font-semibold text-brand-700 underline">
              pricing page
            </Link>
            .
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="First 90 Days"
            title="What happens after you sign up"
            description="No long lock-in. You see what was done, what it cost, and how many enquiries came in, every month."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {industry.steps.map((item, index) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-700">{item.when}</p>
                <h3 className="mt-2 text-xl font-semibold text-ink-900">
                  {String(index + 1).padStart(2, "0")}. {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{item.detail}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="rounded-3xl bg-ink-900 px-6 py-10 text-center sm:px-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-300">Free 30-Minute Call</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">{industry.ctaTitle}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-300">
              We will look at your Google listing, website, and competitors, and tell you honestly what to fix first.
              No obligation.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact#lead-form"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                Book a Free Call
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/${siteConfig.phone.replace(/[\s+]/g, "")}?text=${encodeURIComponent(industry.whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                style={{ background: "#25D366" }}
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title={`Questions ${industry.name.toLowerCase()} ask us`}
            description="Straight answers on cost, timelines, and what to expect."
          />
          <FAQAccordion items={industry.faqs} />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Related"
            title="Keep reading"
            description="Guides and services that go deeper on the channels above."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ...industry.relatedLinks,
              {
                label: "All Industries We Serve",
                href: "/industries",
                description: "See digital marketing plans for other professions and business types."
              }
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300"
              >
                <p className="flex items-center justify-between gap-3 text-base font-semibold text-ink-900">
                  {item.label}
                  <ArrowRight className="h-4 w-4 text-brand-600" />
                </p>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <StickyCallBar whatsappText={industry.whatsappText} />
    </div>
  );
}

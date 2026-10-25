import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { FAQItem } from "@/lib/types";
import { defaultOgImage, siteConfig } from "@/data/site";
import { PageBanner, BannerContactRight } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Faridabad",
  description:
    "Top digital marketing agency in Faridabad for SEO, Google Ads, Meta Ads, website development and AI automation. Mayank Digital Labs. Free strategy call today.",
  keywords: [
    "digital marketing agency faridabad",
    "digital marketing company faridabad",
    "seo agency faridabad",
    "google ads agency faridabad",
    "social media marketing faridabad",
    "performance marketing faridabad",
    "lead generation agency faridabad",
    "website development company faridabad",
    "digital marketing nit faridabad",
    "digital marketing sector 28 faridabad"
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/digital-marketing-faridabad"
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Digital Marketing Agency in Faridabad 2026",
    description:
      "Top digital marketing agency in Faridabad for SEO, Google Ads, Meta Ads, website development and AI automation. Mayank Digital Labs. Free strategy call today.",
    url: `${siteConfig.domain}/digital-marketing-faridabad`,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US"
  }
};

const highlightPoints = [
  "Faridabad industrial and retail market expertise",
  "SEO, paid ads, and conversion-optimised landing pages under one team",
  "Weekly reporting with lead pipeline metrics and clear ROI tracking",
  "Campaign setup in 3-5 business days after kickoff",
  "Transparent INR and USD pricing with no hidden charges",
  "AI automation to cut manual follow-up and accelerate sales cycles"
];

const servicesOffered = [
  {
    title: "SEO Services in Faridabad",
    description:
      "Rank on Google for high-intent searches from Faridabad customers. We cover technical SEO, on-page optimisation, local SEO for NIT area and Sector 28, content strategy, and link building for manufacturing and service businesses.",
    href: "/services#seo-services"
  },
  {
    title: "Google Ads Management",
    description:
      "We run Search, Display, and Performance Max campaigns targeting buyers in Faridabad's NIT industrial zone, Sector 28 commercial hub, and Old Faridabad: optimised for the lowest cost per qualified lead.",
    href: "/services#performance-ads"
  },
  {
    title: "Meta Ads (Facebook and Instagram)",
    description:
      "Reach local consumers, manufacturing procurement managers, and healthcare patients across Faridabad with targeted Facebook and Instagram campaigns built around your specific business goals.",
    href: "/services#performance-ads"
  },
  {
    title: "Website Development",
    description:
      "Professional, fast-loading websites for Faridabad businesses: from product catalogues for NIT manufacturers to service booking sites for clinics and retailers in Sector 28.",
    href: "/website-development-company-delhi-ncr"
  },
  {
    title: "AI Agent Automation",
    description:
      "Automate enquiry follow-ups, WhatsApp responses, CRM updates, and appointment booking: giving your Faridabad team more time on high-value work and less time on repetitive admin.",
    href: "/ai-agent-automation-services"
  },
  {
    title: "Social Media Marketing",
    description:
      "Build brand presence for your Faridabad business on Instagram and Facebook with consistent content, product showcases, and community engagement campaigns.",
    href: "/services#seo-services"
  }
];

const whyFaridabad = [
  {
    stat: "6+ Years",
    label: "Digital marketing experience",
    detail: "We have helped manufacturing firms, local retailers, service businesses, and healthcare clinics across Faridabad grow their digital customer base."
  },
  {
    stat: "INR + USD",
    label: "Transparent dual-currency pricing",
    detail: "All plans are listed in both INR and USD. No surprise charges: what you see on the pricing page is exactly what you pay."
  },
  {
    stat: "24 hrs",
    label: "Response time guarantee",
    detail: "After you submit the strategy call form, we respond within 24 hours with a preliminary growth assessment for your business."
  },
  {
    stat: "All-in-One",
    label: "One agency for all channels",
    detail: "Website, SEO, ads, social, and AI automation: all managed under one team so strategy and execution stay tightly aligned."
  }
];

const industries = [
  "Manufacturing and Industrial",
  "Local Retail and Traders",
  "Healthcare and Clinics",
  "Service Businesses",
  "Real Estate and Property",
  "Coaching and Education",
  "Restaurants and Food Brands",
  "Home Services and Contractors"
];

const faqs: FAQItem[] = [
  {
    question: "Do you work only in Faridabad or across the NCR region?",
    answer:
      "We work across Faridabad, Delhi, Gurugram, Noida, and wider NCR. This page focuses on Faridabad-specific campaigns, local SEO, and market positioning for businesses based in and around Faridabad."
  },
  {
    question: "Can digital marketing work for manufacturing or industrial businesses in Faridabad?",
    answer:
      "Absolutely. Many manufacturers and B2B suppliers in Faridabad's NIT industrial area now generate significant leads through Google Ads targeting procurement searches, SEO for product-specific queries, and LinkedIn Ads for decision-maker targeting. Digital has replaced cold calling for many industrial B2B sales cycles."
  },
  {
    question: "What is the minimum budget needed for Google Ads in Faridabad?",
    answer:
      "For Faridabad local campaigns, Google Ads can be effective from INR 15,000 to 20,000 per month in ad spend for local service businesses. Industrial and B2B campaigns may need higher budgets depending on keyword competition. We provide a recommended budget during the free strategy call after reviewing your category."
  },
  {
    question: "How does local SEO help a Faridabad retail or service business?",
    answer:
      "Local SEO helps your business appear in Google Maps results and 'near me' searches within Faridabad. When a customer searches 'dentist in Sector 28 Faridabad' or 'shop near NIT Faridabad', local SEO determines whether your business appears in the top 3 map results. This directly drives foot traffic and phone enquiries."
  },
  {
    question: "Do you work with B2B industrial exporters and suppliers in Faridabad?",
    answer:
      "Yes. Faridabad's NIT industrial zone and Old Faridabad have a large concentration of manufacturers and B2B suppliers. We have experience running digital marketing for industrial businesses: primarily Google Ads targeting procurement queries, SEO for product-specific searches, and LinkedIn targeting for factory managers and procurement heads."
  },
  {
    question: "How long before a Faridabad business sees results from digital marketing?",
    answer:
      "Google Ads and Meta Ads campaigns can generate leads within the first week of going live. Local SEO typically shows measurable improvement in Google Maps rankings within 60 to 90 days and significant organic traffic growth within 4 to 6 months. We set clear milestones at the start of every engagement so you know what to expect at each stage."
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
  description:
    "Digital marketing agency serving Faridabad with SEO, Google Ads, Meta Ads, website development, and AI automation for manufacturing firms, retailers, and service businesses.",
  url: `${siteConfig.domain}/digital-marketing-faridabad`,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressLocality: "Faridabad",
    addressRegion: "Haryana",
    postalCode: "121001",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.4089,
    longitude: 77.3178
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
  areaServed: ["Faridabad", "NIT Faridabad", "Sector 28 Faridabad", "Old Faridabad", "Delhi NCR"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Marketing Services",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SEO Services in Faridabad" },
      { "@type": "ListItem", position: 2, name: "Google Ads Management Faridabad" },
      { "@type": "ListItem", position: 3, name: "Meta Ads Facebook Instagram Faridabad" },
      { "@type": "ListItem", position: 4, name: "Website Development Faridabad" },
      { "@type": "ListItem", position: 5, name: "AI Agent Automation Faridabad" }
    ]
  }
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.domain}/` },
    { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.domain}/services` },
    {
      "@type": "ListItem",
      position: 3,
      name: "Digital Marketing in Faridabad",
      item: `${siteConfig.domain}/digital-marketing-faridabad`
    }
  ]
};

export default function DigitalMarketingFaridabadPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <PageBanner
        image="https://images.pexels.com/photos/17391302/pexels-photo-17391302.jpeg?auto=compress&cs=tinysrgb&w=1400&q=80"
        imageAlt="Modern commercial office buildings India - Digital marketing agency in Faridabad"
        label="FARIDABAD · DELHI NCR"
        heading={
          <>
            Faridabad digital marketing
            <br />
            for the city
            <br />
            <span style={{ color: "#d4820a" }}>going digital.</span>
          </>
        }
        subtitle="SEO, Google Ads, Meta Ads, conversion-optimised websites, and AI automation for manufacturers, retailers, and service businesses across Faridabad."
        right={<BannerContactRight />}
      />

      {/* Why Faridabad Context */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Faridabad Digital Market"
            title="Why Faridabad businesses are shifting to digital customer acquisition"
            description="Faridabad is one of Haryana's largest industrial and commercial cities. Its business community is now making a decisive shift from traditional to digital customer acquisition."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Industrial hub going online</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Faridabad's NIT industrial area hosts hundreds of manufacturing units across engineering, textiles, and chemicals. These businesses increasingly need digital presence to attract procurement teams who now research suppliers on Google before making contact.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">High local search demand</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Faridabad's large residential population actively searches locally for clinics, coaching centres, home services, and retail. Businesses ranking in Google Maps and organic results for these searches consistently outperform those relying on word of mouth alone.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Sector 28 commercial growth</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Sector 28's commercial hub sees strong competition across retail, food, and services. Businesses that combine local SEO with Meta Ads retargeting consistently capture the highest share of foot traffic in this market.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">B2B supplier discovery</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Old Faridabad's dense cluster of B2B suppliers and small manufacturers now receives a growing share of enquiries from Google rather than from trade shows. A well-structured website and targeted Google Ads campaign can open entirely new client pipelines.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Why Us */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <SectionHeading
              eyebrow="Why Mayank Digital Labs"
              title="Built for local demand capture and industrial market conversion"
              description="We understand how Faridabad's manufacturing, retail, and service businesses attract and convert customers online."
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
              title="Proven track record in Faridabad and NCR"
              description="Real metrics from real client engagements across Faridabad, Gurugram, and Delhi NCR."
            />
            <div className="grid grid-cols-2 gap-4">
              {whyFaridabad.map((item) => (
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
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Our Services"
            title="Digital marketing services for Faridabad businesses"
            description="Every channel managed under one roof: from industrial SEO to local Meta Ads campaigns."
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {servicesOffered.map((service) => (
              <Link
                key={service.href + service.title}
                href={service.href}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-ink-900 group-hover:text-brand-700">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                <p className="mt-3 text-xs font-semibold text-brand-600">Learn more →</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Who We Serve"
            title="We work with Faridabad businesses across all sectors"
            description="Our campaigns have driven measurable growth for these business types in Faridabad and across NCR."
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
            Not sure if we cover your industry?{" "}
            <Link href="/contact#lead-form" className="text-brand-600 underline underline-offset-2 hover:text-brand-800">
              Send us a message
            </Link>{" "}
            and we will respond within 24 hours with an honest assessment.
          </p>
        </Container>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Our Process"
            title="How we start working with Faridabad businesses"
            description="A clear 4-step onboarding so you know exactly what to expect from day one."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                step: "01",
                title: "Free Strategy Call",
                detail: "We discuss your business type, current marketing, target customers, and growth goals. No commitment required."
              },
              {
                step: "02",
                title: "Audit and Roadmap",
                detail: "We audit your website, existing channels, and Faridabad competitors: then deliver a custom growth roadmap within 48 hours."
              },
              {
                step: "03",
                title: "Campaign Setup",
                detail: "We build campaigns, creatives, and landing pages. Most Faridabad campaigns go live within 5 to 10 business days."
              },
              {
                step: "04",
                title: "Weekly Reporting",
                detail: "You receive weekly reports covering leads generated, ad spend, conversions, and recommended actions for the next week."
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

      {/* Social Proof */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Results"
            title="What clients say about working with us"
            description="Reliable lead generation and lower cost per customer are what Faridabad clients consistently report."
          />
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                metric: "3x",
                label: "More inbound enquiries",
                detail: "A Faridabad industrial supplier tripled inbound enquiries within 5 months of launching SEO and Google Ads together."
              },
              {
                metric: "50%",
                label: "Lower paid search CPA",
                detail: "A Sector 28 service business cut their cost per acquisition by 50% after we restructured their Google Ads targeting."
              },
              {
                metric: "5 days",
                label: "Campaign live in",
                detail: "A Faridabad healthcare clinic went from brief to live Meta Ads campaign in under 5 business days."
              }
            ].map((item) => (
              <div key={item.metric} className="rounded-xl border border-slate-100 bg-slate-50 p-5">
                <p className="text-3xl font-bold text-brand-600">{item.metric}</p>
                <p className="mt-1 text-sm font-semibold text-ink-900">{item.label}</p>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing Transparency */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Transparent Pricing"
            title="What does digital marketing cost in Faridabad?"
            description="Published starting prices in INR and USD: no hidden fees, no lock-in contracts."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { service: "SEO", from: "Rs 9,999", usd: "USD 120", note: "per month", detail: "Keyword research, on-page optimisation, technical fixes, and monthly reporting." },
              { service: "Google Ads", from: "Rs 9,999", usd: "USD 120", note: "management/month", detail: "Campaign setup, ad copy testing, bid optimisation, and weekly reports. Ad spend is separate." },
              { service: "Meta Ads", from: "Rs 9,999", usd: "USD 120", note: "management/month", detail: "Facebook and Instagram campaigns with creatives, audience targeting, and A/B testing." },
              { service: "Website", from: "Rs 24,999", usd: "USD 300", note: "per project", detail: "Mobile-first design, Core Web Vitals optimisation, lead forms, and on-page SEO setup." },
              { service: "Social Media", from: "Rs 7,999", usd: "USD 95", note: "per month", detail: "Content calendar, reels strategy, captions, hashtags, and monthly performance call." },
              { service: "AI Automation", from: "Rs 17,999", usd: "USD 220", note: "per month", detail: "WhatsApp bots, CRM automation, lead follow-up workflows, and performance monitoring." },
            ].map((item) => (
              <div key={item.service} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">{item.service}</p>
                <p className="mt-2 text-2xl font-bold text-ink-900">From {item.from}</p>
                <p className="text-xs text-slate-500">{item.usd} &middot; {item.note}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500 max-w-2xl">
            All prices shown are starting points. Final pricing depends on scope, market competition, and campaign goals.{" "}
            <Link href="/pricing" className="text-brand-600 underline underline-offset-2 hover:text-brand-800">See full pricing plans</Link>{" "}
            or{" "}
            <Link href="/contact#lead-form" className="text-brand-600 underline underline-offset-2 hover:text-brand-800">book a free strategy call</Link>{" "}
            for a custom quote.
          </p>
        </Container>
      </section>

      {/* Blog links */}
      <section className="py-12 sm:py-14">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Learn More"
            title="Free guides for Faridabad business owners"
            description="Practical guides on digital marketing, SEO, and AI automation: written for Indian businesses."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "What to Expect from a Digital Marketing Agency: First 90 Days", href: "/blog/what-to-expect-digital-marketing-agency-90-days" },
              { label: "SEO vs Google Ads: Which Is Better for Your Business?", href: "/blog/seo-vs-google-ads-which-is-better-2026" },
              { label: "How Long Does SEO Take to Show Results in India?", href: "/blog/how-long-seo-takes-results-india-2026" },
              { label: "How Much Does Digital Marketing Cost in India 2026?", href: "/blog/digital-marketing-cost-india-2026" }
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
            title="Questions from Faridabad business owners"
            description="Straight answers before we start execution."
          />
          <FAQAccordion items={faqs} />
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink-900 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-4">
            MAYANK DIGITAL LABS · FARIDABAD
          </p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
            Ready to grow your Faridabad business with digital marketing?
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Book a free 30-minute strategy call. We will review your current marketing, identify quick-win opportunities, and share a practical growth roadmap: no commitment required.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PrimaryLink href="/contact#lead-form">Book Free Strategy Call →</PrimaryLink>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-slate-500 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-brand-300 hover:text-brand-200"
            >
              View Services
            </Link>
          </div>
          <p className="mt-4 text-xs text-slate-400">
            Serving Faridabad · {siteConfig.phone} · {siteConfig.email}
          </p>
        </Container>
      </section>
    </div>
  );
}

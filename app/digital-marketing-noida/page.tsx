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
  title: "Digital Marketing Agency Noida",
  description:
    "Top digital marketing agency in Noida for SEO, Google Ads, Meta Ads, website development and AI automation. Mayank Digital Labs. Free strategy call today.",
  keywords: [
    "digital marketing agency noida",
    "digital marketing company noida",
    "seo agency noida",
    "google ads agency noida",
    "social media marketing noida",
    "performance marketing noida",
    "lead generation agency noida",
    "website development company noida",
    "ai automation agency noida",
    "digital marketing sector 62 noida"
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/digital-marketing-noida"
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Digital Marketing Agency in Noida 2026",
    description:
      "Top digital marketing agency in Noida for SEO, Google Ads, Meta Ads, website development and AI automation. Mayank Digital Labs. Free strategy call today.",
    url: `${siteConfig.domain}/digital-marketing-noida`,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US"
  }
};

const highlightPoints = [
  "Noida IT corridor expertise: we understand your B2B and startup market",
  "SEO, paid ads, and conversion-optimised landing pages under one team",
  "Weekly reporting with lead pipeline and revenue attribution metrics",
  "Campaign setup in 3-5 business days after kickoff",
  "Transparent INR and USD pricing with no hidden charges",
  "AI automation to reduce manual sales tasks and speed up follow-up"
];

const servicesOffered = [
  {
    title: "SEO Services in Noida",
    description:
      "Rank on Google for the keywords Noida IT buyers, startups, and consumers search. We handle technical SEO, on-page optimisation, local SEO for Sector 62 and Sector 18, content clusters, and link acquisition.",
    href: "/services#seo-services"
  },
  {
    title: "Google Ads Management",
    description:
      "We run Search, Display, and Performance Max campaigns targeting high-intent buyers in Noida's IT hubs, commercial sectors, and residential areas: optimised for the lowest cost per qualified lead.",
    href: "/services#performance-ads"
  },
  {
    title: "Meta Ads (Facebook and Instagram)",
    description:
      "Reach IT professionals, e-commerce buyers, real estate prospects, and startup decision-makers in Noida through highly targeted Facebook and Instagram ad campaigns.",
    href: "/services#performance-ads"
  },
  {
    title: "Website Development",
    description:
      "Fast, mobile-first websites built for conversion. Whether you are an IT services firm in Sector 63 or an e-commerce brand scaling from Film City, we build sites that turn visitors into customers.",
    href: "/website-development-company-delhi-ncr"
  },
  {
    title: "AI Agent Automation",
    description:
      "Automate lead qualification, CRM updates, WhatsApp follow-ups, and appointment scheduling using AI agents: giving your Noida sales team more time to close deals.",
    href: "/ai-agent-automation-services"
  },
  {
    title: "Social Media Marketing",
    description:
      "Build brand credibility on LinkedIn and Instagram with consistent content strategies designed for Noida's tech-savvy, digitally active professional audience.",
    href: "/services#seo-services"
  }
];

const whyNoida = [
  {
    stat: "6+ Years",
    label: "Digital marketing experience",
    detail: "We have helped IT firms, BPOs, e-commerce startups, and real estate companies in Noida grow their digital pipeline consistently."
  },
  {
    stat: "INR + USD",
    label: "Transparent dual-currency pricing",
    detail: "All plans are listed in both INR and USD. No surprise charges: what you see on the pricing page is what you pay."
  },
  {
    stat: "24 hrs",
    label: "Response time guarantee",
    detail: "After you submit the strategy call form, we respond within 24 hours with a preliminary growth assessment for your Noida business."
  },
  {
    stat: "All-in-One",
    label: "One agency for all channels",
    detail: "Website, SEO, ads, social, and AI automation: all managed under one team so strategy and execution stay perfectly aligned."
  }
];

const industries = [
  "IT and Software Companies",
  "BPOs and KPOs",
  "Startups and Scaleups",
  "E-commerce Brands",
  "Real Estate Developers",
  "Healthcare and Diagnostics",
  "Educational Institutions",
  "Manufacturing and B2B"
];

const faqs: FAQItem[] = [
  {
    question: "Do you work only in Noida or across all NCR?",
    answer:
      "We work across Noida, Greater Noida, Delhi, Gurugram, and wider NCR. This page focuses on Noida-specific strategy: SEO for Noida searches, local ad targeting, and market positioning for Noida businesses."
  },
  {
    question: "Which digital marketing channels work best for Noida IT companies?",
    answer:
      "For IT and software companies in Noida, we typically recommend LinkedIn Ads for decision-maker targeting, Google Search Ads for bottom-of-funnel keywords, and SEO for organic authority building. The mix depends on your sales cycle length and target buyer."
  },
  {
    question: "Can you help a Noida startup with limited marketing budget?",
    answer:
      "Yes. We offer starter packages designed for early-stage startups. We prioritise organic SEO and one paid channel first: then scale spend as results come in. Our goal is measurable ROI from month one, not large upfront commitments."
  },
  {
    question: "How do you handle digital marketing for e-commerce brands in Noida?",
    answer:
      "For e-commerce brands, we typically run Google Shopping Ads and Meta Ads together with conversion-rate optimisation on landing pages. We track cost-per-purchase, ROAS, and lifetime value: not just clicks. SEO content builds long-term organic traffic alongside paid campaigns."
  },
  {
    question: "What does digital marketing cost for a Noida business?",
    answer:
      "SEO starts from Rs 9,999 per month. Google Ads management starts from Rs 9,999 per month (ad spend is separate). Meta Ads management starts from Rs 9,999 per month. Website development starts from Rs 24,999 per project. AI automation starts from Rs 17,999 per month. We share a full breakdown and custom quote on the free strategy call."
  },
  {
    question: "Do you work with IT service exporters and BPOs in Sector 62 and Sector 63?",
    answer:
      "Yes. We have experience running digital marketing for IT service companies and BPOs in Noida's Sector 62 and Sector 63 IT corridor. For exporters and companies targeting international clients, we build campaigns focused on LinkedIn authority, SEO for service-specific queries, and high-converting B2B landing pages."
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
    "Digital marketing agency serving Noida with SEO, Google Ads, Meta Ads, website development, and AI automation for IT firms, startups, and e-commerce brands.",
  url: `${siteConfig.domain}/digital-marketing-noida`,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201301",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.5355,
    longitude: 77.391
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
  areaServed: ["Noida", "Sector 62 Noida", "Sector 18 Noida", "Film City Noida", "Greater Noida", "Delhi NCR"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Marketing Services",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SEO Services in Noida" },
      { "@type": "ListItem", position: 2, name: "Google Ads Management Noida" },
      { "@type": "ListItem", position: 3, name: "Meta Ads Facebook Instagram Noida" },
      { "@type": "ListItem", position: 4, name: "Website Development Noida" },
      { "@type": "ListItem", position: 5, name: "AI Agent Automation Noida" }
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
      name: "Digital Marketing in Noida",
      item: `${siteConfig.domain}/digital-marketing-noida`
    }
  ]
};

export default function DigitalMarketingNoidaPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <PageBanner
        image="https://images.pexels.com/photos/36392046/pexels-photo-36392046.jpeg?auto=compress&cs=tinysrgb&w=1400&q=80"
        imageAlt="Noida high-rise residential buildings - Digital marketing agency in Noida"
        label="NOIDA · DELHI NCR"
        heading={
          <>
            Noida digital marketing
            <br />
            built for the
            <br />
            <span style={{ color: "#d4820a" }}>IT corridor.</span>
          </>
        }
        subtitle="SEO, Google Ads, Meta Ads, conversion-optimised websites, and AI automation for IT firms, startups, and businesses across Noida's fast-growing market."
        right={<BannerContactRight />}
      />

      {/* Why Noida Context */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Noida Digital Market"
            title="Why Noida businesses need digital-first marketing"
            description="Noida is one of India's fastest-growing IT corridors. Its consumers are digital-first and research everything online before making decisions."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">IT corridor concentration</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Sector 62 and Sector 63 house hundreds of IT companies and BPOs. These businesses compete for both B2B clients and skilled talent: making SEO, LinkedIn Ads, and employer branding critical digital investments.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Digital-first consumer base</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Noida's large working professional population actively searches Google and uses Instagram daily. Businesses in Sector 18's retail hub, real estate projects near Film City, and local service providers all benefit from targeted digital campaigns.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Startup and e-commerce growth</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Noida's startup ecosystem is expanding rapidly. New e-commerce brands and SaaS companies need growth marketing from day one: a combination of performance ads for fast traction and SEO for sustainable long-term traffic.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">High real estate activity</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Real estate developers and brokers in Noida face intense online competition. Winning the search results for locality-specific queries, running targeted Meta Ads, and maintaining strong Google Maps presence are non-negotiable for this sector.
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
              title="Built for Noida's tech-driven market"
              description="We understand the competitive landscape across Noida's IT hubs, commercial zones, and residential sectors."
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
              title="Proven track record in Noida and NCR"
              description="Real metrics from real client engagements across Noida, Gurugram, and Delhi NCR."
            />
            <div className="grid grid-cols-2 gap-4">
              {whyNoida.map((item) => (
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
            title="Digital marketing services for Noida businesses"
            description="From SEO to AI automation: every channel managed under one roof so strategy and execution stay aligned."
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
            title="We work with Noida businesses across all sectors"
            description="Our campaigns have driven growth for these business types in Noida and across NCR."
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
            title="How we start working with Noida businesses"
            description="A clear 4-step onboarding so you know exactly what to expect from day one."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                step: "01",
                title: "Free Strategy Call",
                detail: "We discuss your business, current marketing, target customers in Noida and beyond, and your growth goals. No commitment required."
              },
              {
                step: "02",
                title: "Audit and Roadmap",
                detail: "We audit your website, existing channels, and Noida competitors: then deliver a custom growth roadmap within 48 hours."
              },
              {
                step: "03",
                title: "Campaign Setup",
                detail: "We build campaigns, creatives, and landing pages. Most Noida campaigns go live within 5 to 10 business days."
              },
              {
                step: "04",
                title: "Weekly Reporting",
                detail: "You receive weekly reports covering leads, ad spend, conversions, and recommended actions for the following week."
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
            title="What Noida clients say about working with us"
            description="Measurable lead growth and reduced cost per acquisition are what Noida clients consistently report."
          />
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                metric: "4x",
                label: "Organic traffic growth",
                detail: "A Noida IT services firm quadrupled organic search traffic within 8 months through our technical SEO and content strategy."
              },
              {
                metric: "35%",
                label: "Lower cost per lead",
                detail: "A Sector 62 startup reduced Google Ads cost per lead by 35% after we rebuilt their keyword targeting and landing pages."
              },
              {
                metric: "5 days",
                label: "Campaign live in",
                detail: "A Noida e-commerce brand went from brief to live Meta Ads campaign in under 5 business days."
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
            title="What does digital marketing cost in Noida?"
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
            title="Free guides for Noida business owners"
            description="Practical guides on digital marketing, SEO, and AI automation: written for Indian businesses."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "AI Automation for Small Businesses in India 2026", href: "/blog/ai-automation-small-business-india-2026" },
              { label: "SEO vs Google Ads: Which Is Better for Your Business?", href: "/blog/seo-vs-google-ads-which-is-better-2026" },
              { label: "Google Ads vs Meta Ads for Indian Businesses 2026", href: "/blog/google-ads-vs-meta-ads-india-2026" },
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
            title="Questions from Noida business owners"
            description="Straight answers before we start execution."
          />
          <FAQAccordion items={faqs} />
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink-900 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-4">
            MAYANK DIGITAL LABS · NOIDA
          </p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
            Ready to grow your Noida business with digital marketing?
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
            Serving Noida · {siteConfig.phone} · {siteConfig.email}
          </p>
        </Container>
      </section>
    </div>
  );
}

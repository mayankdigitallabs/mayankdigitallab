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
  title: "Digital Marketing Agency Delhi",
  description:
    "Top digital marketing agency in Delhi for SEO, Google Ads, Meta Ads, website development and AI automation. Mayank Digital Labs. Free strategy call today.",
  keywords: [
    "digital marketing agency delhi",
    "digital marketing company delhi",
    "seo agency delhi",
    "google ads agency delhi",
    "social media marketing delhi",
    "performance marketing delhi",
    "lead generation agency delhi",
    "website development company delhi",
    "ai automation agency delhi",
    "digital marketing agency new delhi"
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/digital-marketing-delhi"
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Digital Marketing Agency in Delhi 2026",
    description:
      "Top digital marketing agency in Delhi for SEO, Google Ads, Meta Ads, website development and AI automation. Mayank Digital Labs. Free strategy call today.",
    url: `${siteConfig.domain}/digital-marketing-delhi`,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US"
  }
};

const highlightPoints = [
  "Delhi-specific keyword strategy targeting local buyer intent",
  "SEO, paid ads, and conversion-optimised landing pages under one team",
  "Weekly reporting with lead and pipeline metrics",
  "Campaign setup in 3-5 business days after kickoff",
  "Transparent INR and USD pricing with no hidden charges",
  "AI automation to cut manual follow-up and accelerate sales"
];

const servicesOffered = [
  {
    title: "SEO Services in Delhi",
    description:
      "Rank on Google for the keywords your Delhi customers search daily. We handle technical SEO, on-page optimisation, local SEO for areas like Connaught Place and South Delhi, content strategy, and link building.",
    href: "/services#seo-services"
  },
  {
    title: "Google Ads Management",
    description:
      "We run Search, Display, and Performance Max campaigns on Google: capturing high-intent Delhi buyers and optimising bids for the lowest cost-per-lead in your category.",
    href: "/services#performance-ads"
  },
  {
    title: "Meta Ads (Facebook and Instagram)",
    description:
      "Reach your ideal customer across Connaught Place, Lajpat Nagar, Rohini, Dwarka, and beyond with targeted Facebook and Instagram ads built for lead generation and brand recall.",
    href: "/services#performance-ads"
  },
  {
    title: "Website Development",
    description:
      "Fast, mobile-first websites designed to convert visitors into enquiries. From landing pages for Karol Bagh retailers to full corporate sites for South Delhi enterprises.",
    href: "/website-development-company-delhi-ncr"
  },
  {
    title: "AI Agent Automation",
    description:
      "Automate WhatsApp follow-ups, CRM updates, appointment booking, and lead qualification using AI agents: saving your Delhi team hours every week without extra staff.",
    href: "/ai-agent-automation-services"
  },
  {
    title: "Social Media Marketing",
    description:
      "Build brand authority on Instagram and LinkedIn with consistent content, engagement campaigns, and platform-specific growth strategies tailored to Delhi audiences.",
    href: "/services#seo-services"
  }
];

const whyDelhi = [
  {
    stat: "6+ Years",
    label: "Digital marketing experience",
    detail: "We have helped enterprises, D2C brands, law firms, and healthcare providers across Delhi grow their online revenue consistently."
  },
  {
    stat: "INR + USD",
    label: "Transparent dual-currency pricing",
    detail: "All plans are listed in both INR and USD. No surprise charges: what you see on our pricing page is what you pay."
  },
  {
    stat: "24 hrs",
    label: "Response time guarantee",
    detail: "After you submit the strategy call form, we respond within 24 hours with an initial growth assessment for your business."
  },
  {
    stat: "All-in-One",
    label: "One agency for all channels",
    detail: "Website, SEO, ads, social, and AI automation: all managed under one execution team so strategy and delivery stay aligned."
  }
];

const industries = [
  "Enterprises and Corporates",
  "D2C and E-commerce Brands",
  "Healthcare and Clinics",
  "B2B Service Companies",
  "Law Firms and Legal Services",
  "Restaurants and Food Brands",
  "Real Estate and Property",
  "Coaching and Education"
];

const faqs: FAQItem[] = [
  {
    question: "Do you work only in Delhi or all NCR?",
    answer:
      "We work across Delhi, Gurugram, Noida, Faridabad, Greater Noida, and wider NCR. This page focuses on Delhi-specific strategy, local SEO, and market positioning for Delhi businesses."
  },
  {
    question: "Which digital marketing channels work best for Delhi businesses?",
    answer:
      "Most Delhi businesses see the best results from local SEO, Google Search Ads targeting high-intent queries, Meta Ads for brand awareness, and high-conversion landing pages. The right mix depends on your business type and budget."
  },
  {
    question: "How long does it take to see results from SEO in Delhi?",
    answer:
      "For local SEO in Delhi, most businesses see measurable improvements in rankings and organic traffic within 3 to 6 months. Google Ads and Meta Ads can generate leads within the first week of going live."
  },
  {
    question: "Can you manage both website and digital marketing for a Delhi business?",
    answer:
      "Yes. We handle website design and development, SEO, Google Ads, Meta Ads, social media, and AI automation: all under one team. This keeps strategy and execution tightly aligned without coordination gaps between vendors."
  },
  {
    question: "What does digital marketing cost for a Delhi business?",
    answer:
      "SEO starts from Rs 9,999 per month. Google Ads management starts from Rs 9,999 per month (ad spend is separate). Meta Ads management starts from Rs 9,999 per month. Website development starts from Rs 24,999 per project. AI automation starts from Rs 17,999 per month. We share a detailed quote on the free strategy call after reviewing your market, goals, and competition."
  },
  {
    question: "Can you help a small business in East, North, or West Delhi with a limited budget?",
    answer:
      "Yes. We have starter packages designed for small businesses: typically starting with one paid channel (Google Ads or Meta Ads) and local SEO, then scaling as results come in. Delhi's outer areas like Rohini, Dwarka, and Uttam Nagar have lower keyword competition than central Delhi: meaning lower cost per lead for businesses that start early."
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
    "Digital marketing agency serving Delhi with SEO, Google Ads, Meta Ads, website development, and AI automation services.",
  url: `${siteConfig.domain}/digital-marketing-delhi`,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110001",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.6139,
    longitude: 77.209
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
  areaServed: ["Delhi", "New Delhi", "Connaught Place", "South Delhi", "Rohini", "Dwarka", "Delhi NCR"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Marketing Services",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SEO Services in Delhi" },
      { "@type": "ListItem", position: 2, name: "Google Ads Management Delhi" },
      { "@type": "ListItem", position: 3, name: "Meta Ads Facebook Instagram Delhi" },
      { "@type": "ListItem", position: 4, name: "Website Development Delhi" },
      { "@type": "ListItem", position: 5, name: "AI Agent Automation Delhi" }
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
      name: "Digital Marketing in Delhi",
      item: `${siteConfig.domain}/digital-marketing-delhi`
    }
  ]
};

export default function DigitalMarketingDelhiPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <PageBanner
        image="https://images.pexels.com/photos/33434785/pexels-photo-33434785.jpeg?auto=compress&cs=tinysrgb&w=1400&q=80"
        imageAlt="India Gate New Delhi at sunset - Digital marketing agency in Delhi"
        label="DELHI · DELHI NCR"
        heading={
          <>
            Delhi digital marketing
            <br />
            that generates
            <br />
            <span style={{ color: "#d4820a" }}>real leads.</span>
          </>
        }
        subtitle="SEO, Google Ads, Meta Ads, conversion-optimised websites, and AI automation for businesses in Delhi and across India's capital region."
        right={<BannerContactRight />}
      />

      {/* Why Delhi Context */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Delhi Digital Market"
            title="Why Delhi businesses need strong digital marketing"
            description="India's capital is also its most competitive commercial market. Customers in Delhi research everything online before making a purchase or booking."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Massive online competition</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Every business category in Delhi, from Connaught Place restaurants to Rajouri Garden retailers, now competes online. A strong SEO and paid ads presence is no longer optional: it is the baseline for customer acquisition.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">High-intent local searches</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Delhi consumers use hyper-local search queries like "best clinic in Lajpat Nagar" or "lawyer in South Delhi." Businesses that rank for these terms capture customers who are ready to buy, not just browse.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Multi-channel decision journey</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Delhi customers check Google, Instagram, and WhatsApp before making most purchasing decisions. A business visible only on one channel loses customers to competitors who are present across all three.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Enterprise and D2C opportunity</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Delhi hosts both large enterprises in areas like Connaught Place and a growing D2C startup scene. Digital marketing strategies must work at both ends: broad brand awareness and hyper-targeted lead generation.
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
              title="Proven track record across Delhi NCR"
              description="Real metrics from real client engagements across Delhi, Gurugram, Noida, and Greater NCR."
            />
            <div className="grid grid-cols-2 gap-4">
              {whyDelhi.map((item) => (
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
            title="Digital marketing services for Delhi businesses"
            description="From SEO to AI automation: everything under one roof so your marketing stays aligned and measurable."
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

      {/* Local market knowledge */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Local Knowledge"
            title="We understand Delhi's commercial landscape"
            description="From CP to Dwarka, we build campaigns that speak to how Delhi customers actually search and buy."
          />
          <div className="prose prose-slate max-w-none text-sm leading-relaxed text-slate-600">
            <p>
              Connaught Place remains Delhi's commercial nerve centre, hosting financial services firms, professional service providers, and high-footfall retail. Karol Bagh and Rajouri Garden drive strong consumer commerce with dense competition across fashion, electronics, and food. South Delhi areas including Lajpat Nagar and Defence Colony have a high concentration of premium healthcare, legal, and education businesses.
            </p>
            <p className="mt-4">
              Rohini and Dwarka represent Delhi's suburban growth zones: large residential populations with strong local service demand for clinics, coaching centres, home services, and retail. These areas have high mobile search activity and respond well to a combination of local SEO, Google Maps optimisation, and Meta Ads retargeting.
            </p>
            <p className="mt-4">
              We build Delhi campaigns with area-specific landing pages, localised ad copy, and geo-targeted bidding strategies. The result is a lower cost per lead and higher conversion rates compared to generic city-wide campaigns.
            </p>
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Who We Serve"
            title="We work with Delhi businesses across all sectors"
            description="Our team has experience running campaigns across these business types in Delhi and across NCR."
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
      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Our Process"
            title="How we start working with Delhi businesses"
            description="A clear 4-step onboarding so you know exactly what to expect from day one."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                step: "01",
                title: "Free Strategy Call",
                detail: "We discuss your business, current marketing spend, target customers, and growth goals. No commitment required."
              },
              {
                step: "02",
                title: "Audit and Roadmap",
                detail: "We audit your website, existing channels, and competitors in Delhi: then send a custom growth roadmap within 48 hours."
              },
              {
                step: "03",
                title: "Campaign Setup",
                detail: "We build campaigns, ad creatives, and landing pages. Most Delhi campaigns go live within 5 to 10 business days."
              },
              {
                step: "04",
                title: "Weekly Reporting",
                detail: "You receive weekly reports covering leads, ad spend, conversions, and recommended next steps."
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
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Results"
            title="What Delhi clients say about working with us"
            description="Consistent lead generation and measurable growth are the two outcomes Delhi clients care about most."
          />
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                metric: "3x",
                label: "More organic traffic",
                detail: "A South Delhi healthcare provider tripled organic search traffic within 6 months of starting SEO with us."
              },
              {
                metric: "40%",
                label: "Lower cost per lead",
                detail: "A B2B services firm in Connaught Place cut their Google Ads cost per lead by 40% after we rebuilt their campaign structure."
              },
              {
                metric: "5 days",
                label: "Campaign live in",
                detail: "A Karol Bagh retail brand went from briefing to live Meta Ads campaign in under 5 business days."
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
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Transparent Pricing"
            title="What does digital marketing cost in Delhi?"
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
      <section className="bg-white py-12 sm:py-14">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Learn More"
            title="Free guides for Delhi business owners"
            description="Practical guides on digital marketing, SEO, and AI automation: written for Indian businesses."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "How to Choose a Digital Marketing Agency in 2026", href: "/blog/choose-digital-marketing-agency-gurugram-2026" },
              { label: "SEO vs Google Ads: Which Is Better for Your Business?", href: "/blog/seo-vs-google-ads-which-is-better-2026" },
              { label: "How Much Does Digital Marketing Cost in India 2026?", href: "/blog/digital-marketing-cost-india-2026" },
              { label: "How Long Does SEO Take to Show Results in India?", href: "/blog/how-long-seo-takes-results-india-2026" }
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
      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions from Delhi business owners"
            description="Straight answers before we start execution."
          />
          <FAQAccordion items={faqs} />
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink-900 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-4">
            MAYANK DIGITAL LABS · DELHI NCR
          </p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
            Ready to grow your Delhi business with digital marketing?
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
            Serving Delhi · {siteConfig.phone} · {siteConfig.email}
          </p>
        </Container>
      </section>
    </div>
  );
}

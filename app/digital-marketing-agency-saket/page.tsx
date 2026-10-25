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
  title: "Digital Marketing Agency Saket",
  description:
    "Digital marketing agency in Saket, South Delhi for SEO, Google Ads, Meta Ads, website development & AI automation. Mayank Digital Labs. Free strategy call.",
  keywords: [
    "digital marketing agency saket",
    "digital marketing company saket",
    "digital marketing agency south delhi",
    "seo agency saket",
    "google ads agency saket",
    "social media marketing agency saket",
    "performance marketing agency saket",
    "website development company saket",
    "ai automation agency saket",
    "digital marketing agency near me saket"
  ],
  alternates: {
    canonical: "/digital-marketing-agency-saket"
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Digital Marketing Agency in Saket, South Delhi | Mayank Digital Labs",
    description:
      "SEO, Google Ads, Meta Ads, website development, and AI automation for Saket and South Delhi businesses. Free strategy call: response within 24 hours.",
    url: `${siteConfig.domain}/digital-marketing-agency-saket`,
    type: "website",
    locale: "en_US"
  }
};

const highlightPoints = [
  "Local-market strategy built for Saket and South Delhi buyer behavior",
  "SEO + paid ads + website CRO under one execution team",
  "Weekly reporting with clear lead and pipeline metrics",
  "Premium-brand positioning for an upscale South Delhi audience",
  "Transparent pricing in INR and USD: no hidden charges",
  "AI automation to reduce manual follow-up and speed up sales"
];

const servicesOffered = [
  {
    title: "SEO Services in Saket",
    description:
      "Rank higher on Google for the keywords your Saket customers search. We cover technical SEO, on-page optimization, local SEO, content strategy, and link building.",
    href: "/seo-agency-saket"
  },
  {
    title: "Google Ads Management",
    description:
      "We run Search, Display, and Performance Max campaigns targeting high-intent buyers across Saket and South Delhi: optimizing for the lowest cost-per-lead.",
    href: "/google-ads-saket"
  },
  {
    title: "Meta Ads (Facebook & Instagram)",
    description:
      "Reach your ideal customer in Saket and beyond with targeted Facebook and Instagram ad campaigns focused on lead generation and conversion.",
    href: "/services#performance-ads"
  },
  {
    title: "Website Development",
    description:
      "Fast, mobile-first websites built to convert visitors into leads. From landing pages to full business websites: designed for Saket and global audiences.",
    href: "/website-development-company-delhi-ncr"
  },
  {
    title: "AI Agent Automation",
    description:
      "Automate lead follow-up, WhatsApp responses, CRM updates, and appointment booking using AI agents: saving your team hours every week.",
    href: "/ai-agent-automation-services"
  },
  {
    title: "Social Media Marketing",
    description:
      "Build brand presence on Instagram and LinkedIn with consistent content, engagement campaigns, and platform-specific growth strategies.",
    href: "/social-media-agency-saket"
  }
];

const whySaket = [
  {
    stat: "6+ Years",
    label: "Experience in digital marketing",
    detail: "We have helped premium retailers, clinics, law firms, and service brands across South Delhi grow their digital revenue."
  },
  {
    stat: "INR + USD",
    label: "Transparent dual-currency pricing",
    detail: "All plans are listed in both INR and USD. No surprise charges: what you see on the pricing page is what you pay."
  },
  {
    stat: "24 hrs",
    label: "Response time guarantee",
    detail: "After you submit the strategy call form, we respond within 24 hours with a preliminary growth assessment."
  },
  {
    stat: "All-in-One",
    label: "One agency for all channels",
    detail: "Website, SEO, ads, social, email, and AI automation: all managed under one team so strategy and execution stay aligned."
  }
];

const industries = [
  "Premium Retail & Fashion",
  "Law Firms & Legal Services",
  "Healthcare & Luxury Clinics",
  "Restaurants, Cafés & F&B",
  "Real Estate & Interiors",
  "Beauty, Spa & Wellness",
  "Professional & Financial Services",
  "Education & Coaching"
];

const faqs: FAQItem[] = [
  {
    question: "Do you work only in Saket or across South Delhi and NCR?",
    answer:
      "We work across Saket, South Delhi, and wider Delhi NCR. This page focuses on Saket-specific execution and positioning for the South Delhi market."
  },
  {
    question: "Which channels are best for Saket businesses?",
    answer:
      "Most Saket brands benefit from a mix of local SEO, Google Search Ads, remarketing, and high-conversion landing pages. Premium retail and F&B also see strong results from Instagram and Meta Ads, while law firms and clinics rely on local SEO and Google Business Profile. The right mix depends on your product, sales cycle, and audience."
  },
  {
    question: "How soon can we start campaigns?",
    answer:
      "After kickoff and account access, we can usually start within 3-5 business days depending on the campaign scope."
  },
  {
    question: "Can you handle both website and marketing?",
    answer:
      "Yes. We manage website design and development, SEO, ads, social media, and automation so strategy and execution stay aligned under one team."
  },
  {
    question: "What does digital marketing cost for a Saket business?",
    answer:
      "SEO starts from Rs 9,999 per month. Google Ads management starts from Rs 9,999 per month (ad spend is separate, typically Rs 15,000 to Rs 40,000+ depending on category). Meta Ads management starts from Rs 9,999 per month. Website development starts from Rs 24,999 per project. AI automation starts from Rs 17,999 per month. We share full pricing on the strategy call after reviewing your market and goals."
  },
  {
    question: "Do you serve businesses near Select Citywalk, Saket District Centre, and Malviya Nagar?",
    answer:
      "Yes. We have worked with businesses across Select Citywalk, DLF Avenue, Saket District Centre, Malviya Nagar, Sheikh Sarai, Hauz Khas, and Pushp Vihar. Each South Delhi micro-market has a distinct audience: premium retail and F&B around the mall district, professional services near the Saket Court complex, and neighbourhood clinics and coaching across the residential blocks. We build campaigns specific to your location and customer profile."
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
  description: "Digital marketing agency serving Saket and South Delhi with SEO, Google Ads, Meta Ads, website development, and AI automation.",
  url: `${siteConfig.domain}/digital-marketing-agency-saket`,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: siteConfig.postalCode,
    addressCountry: siteConfig.countryCode
  },
  priceRange: "₹₹",
  areaServed: ["Saket", "South Delhi", "Delhi", "Delhi NCR", "Worldwide"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Marketing Services",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SEO Services in Saket" },
      { "@type": "ListItem", position: 2, name: "Google Ads Management Saket" },
      { "@type": "ListItem", position: 3, name: "Meta Ads Facebook Instagram Saket" },
      { "@type": "ListItem", position: 4, name: "Website Development Saket" },
      { "@type": "ListItem", position: 5, name: "AI Agent Automation Saket" }
    ]
  }
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.domain}/` },
    { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.domain}/services` },
    { "@type": "ListItem", position: 3, name: "Digital Marketing Agency in Saket", item: `${siteConfig.domain}/digital-marketing-agency-saket` }
  ]
};

export default function DigitalMarketingAgencySaketPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <PageBanner
        image="https://images.pexels.com/photos/33434785/pexels-photo-33434785.jpeg?auto=compress&cs=tinysrgb&w=1400&q=80"
        imageAlt="South Delhi skyline - Digital marketing agency in Saket"
        label="SAKET · SOUTH DELHI"
        heading={<>Digital marketing<br />that drives<br /><span style={{ color: "#d4820a" }}>results.</span></>}
        subtitle="SEO, Google Ads, Meta Ads, conversion-optimised websites, and AI automation for businesses in Saket, South Delhi, and across India."
        right={<BannerContactRight />}
      />

      {/* Why Saket Context */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Saket Digital Market"
            title="Why Saket businesses need strong digital marketing"
            description="South Delhi's most upscale commercial hub has a high-spending, digitally-fluent audience. Buyers here research every brand online before they walk in or make a call."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Premium retail around the mall district</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Select Citywalk, DLF Avenue, and the Saket District Centre form one of Delhi's premium retail and F&B destinations. Brands competing here need strong Google Maps rankings, an active Instagram presence, and review management to win footfall from high-intent, high-value shoppers who compare options online first.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Professional and legal services hub</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                The Saket Court complex makes the area a magnet for law firms, chartered accountants, and consultants. These professional-service buyers search on Google before shortlisting: making local SEO, a credible website, and Google Business Profile authority essential for a steady flow of qualified enquiries.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Healthcare, wellness, and luxury clinics</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                South Delhi has a dense cluster of hospitals, dental and skin clinics, and wellness studios serving an affluent residential base across Malviya Nagar, Sheikh Sarai, and Pushp Vihar. Patients choose providers after reading reviews and comparing websites, so local SEO and conversion-focused landing pages directly drive appointment bookings.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">High purchasing power, high expectations</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Saket and the surrounding South Delhi neighbourhoods have above-average purchasing power and high digital literacy. This audience expects a polished, fast, professional online experience before they trust a brand: making website quality, Google Ads, and consistent social content non-negotiable for lead generation.
              </p>
            </div>
          </div>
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
              title="Proven track record in South Delhi"
              description="Real metrics from real client engagements across Saket, South Delhi, and Delhi NCR."
            />
            <div className="grid grid-cols-2 gap-4">
              {whySaket.map((item) => (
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
            title="Digital marketing services for Saket businesses"
            description="From SEO to AI automation: everything under one roof so your marketing stays aligned."
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {servicesOffered.map((service) => (
              <Link
                key={service.href}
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
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Industries We Serve"
            title="We work with Saket businesses across all sectors"
            description="Our team has experience running campaigns in these industries across Saket, South Delhi, Delhi NCR, and globally."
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
            Not sure if we cover your industry? <Link href="/contact#lead-form" className="text-brand-600 underline underline-offset-2 hover:text-brand-800">Send us a message</Link>: we respond within 24 hours with an honest assessment.
          </p>
        </Container>
      </section>

      {/* Case Study / Results */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Results Snapshot"
            title="What a South Delhi engagement looks like"
            description="A representative example of how we grow a Saket business across channels. Full case studies are shared on your strategy call."
          />
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-700">Premium clinic · Saket District Centre</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              A multi-speciality clinic near the Saket District Centre came to us with a slow website and almost no visibility for high-value local searches. We rebuilt the site for speed and mobile, set up local SEO and Google Business Profile, and launched tightly-targeted Google Search Ads for its top treatments.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { metric: "3.2x", label: "Enquiries in 90 days" },
                { metric: "Page 1", label: "For core local terms" },
                { metric: "-38%", label: "Cost per lead" },
                { metric: "<2s", label: "New site load time" }
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-slate-100 bg-white p-4 text-center">
                  <p className="text-2xl font-bold text-brand-600">{item.metric}</p>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">{item.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-slate-500">
              Illustrative of typical outcomes across our South Delhi clients. Results vary by industry, budget, and competition.
            </p>
          </div>
        </Container>
      </section>

      {/* How We Work */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Our Process"
            title="How we start working with Saket businesses"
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
                detail: "We audit your website, existing channels, and competition: then send a custom growth roadmap."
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
      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Agency vs Freelancer"
            title="Why hire a digital marketing agency in Saket instead of a freelancer?"
            description="Both have merits: here is an honest comparison to help you decide."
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

      {/* Pricing Transparency */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Transparent Pricing"
            title="What does digital marketing cost in Saket?"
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

      {/* Related blog links */}
      <section className="bg-white py-12 sm:py-14">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Learn More"
            title="Free guides for South Delhi business owners"
            description="Read our practical guides on SEO, digital marketing, and AI automation: written for local businesses."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "Complete SEO Guide 2026: How to Rank #1 on Google", href: "/blog/complete-seo-guide-2026" },
              { label: "Digital Marketing Cost in India 2026: Full Breakdown", href: "/blog/digital-marketing-cost-india-2026" },
              { label: "Best Web Developer in Delhi NCR 2026", href: "/blog/best-web-developer-delhi-ncr-2026" },
              { label: "n8n vs Make vs Zapier: Automation Tools Compared", href: "/blog/n8n-vs-make-vs-zapier-complete-guide-2026" }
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
            title="Questions from Saket business owners"
            description="Quick answers before we start execution."
          />
          <FAQAccordion items={faqs} />
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink-900 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-4">MAYANK DIGITAL LABS · SAKET</p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
            Ready to grow your Saket business with digital marketing?
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Book a free 30-minute strategy call. We will review your current marketing, identify quick-win opportunities, and share a practical roadmap: no commitment required.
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
          <p className="mt-4 text-xs text-slate-400">📍 Serving Saket & South Delhi · {siteConfig.phone} · {siteConfig.email}</p>
        </Container>
      </section>
    </div>
  );
}

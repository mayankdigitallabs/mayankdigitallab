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
  title: "Digital Marketing Greater Noida",
  description:
    "Top digital marketing agency in Greater Noida for SEO, Google Ads, Meta Ads, website development and AI automation. Mayank Digital Labs. Free strategy call today.",
  keywords: [
    "digital marketing agency greater noida",
    "digital marketing company greater noida",
    "seo agency greater noida",
    "google ads agency greater noida",
    "social media marketing greater noida",
    "performance marketing greater noida",
    "lead generation agency greater noida",
    "website development company greater noida",
    "digital marketing knowledge park greater noida",
    "digital marketing expo mart greater noida"
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/digital-marketing-greater-noida"
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Digital Marketing Agency Greater Noida 2026",
    description:
      "Top digital marketing agency in Greater Noida for SEO, Google Ads, Meta Ads, website development and AI automation. Mayank Digital Labs. Free strategy call today.",
    url: `${siteConfig.domain}/digital-marketing-greater-noida`,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US"
  }
};

const highlightPoints = [
  "Greater Noida smart city growth expertise: tech, real estate, education",
  "SEO, paid ads, and conversion-optimised landing pages under one team",
  "Weekly reporting with lead pipeline metrics and ROI attribution",
  "Campaign setup in 3-5 business days after kickoff",
  "Transparent INR and USD pricing with no hidden charges",
  "AI automation to cut manual follow-up and accelerate your sales cycle"
];

const servicesOffered = [
  {
    title: "SEO Services in Greater Noida",
    description:
      "Rank on Google for searches from Greater Noida's tech professionals, real estate buyers, and students. We cover technical SEO, on-page optimisation, local SEO for Knowledge Park and Alpha zones, and content strategy.",
    href: "/services#seo-services"
  },
  {
    title: "Google Ads Management",
    description:
      "We run Search, Display, and Performance Max campaigns targeting high-intent buyers near Knowledge Park, Expo Mart, Omega zones, and Alpha street: optimised for the lowest cost per lead in each category.",
    href: "/services#performance-ads"
  },
  {
    title: "Meta Ads (Facebook and Instagram)",
    description:
      "Reach real estate investors, educational institution applicants, tech workers, and startup founders in Greater Noida with targeted Facebook and Instagram ad campaigns built around conversion.",
    href: "/services#performance-ads"
  },
  {
    title: "Website Development",
    description:
      "Fast, mobile-first websites for Greater Noida businesses: from clean corporate sites for tech companies near Knowledge Park to lead-capture landing pages for real estate developers near Expo Mart.",
    href: "/website-development-company-delhi-ncr"
  },
  {
    title: "AI Agent Automation",
    description:
      "Automate lead nurturing, CRM data entry, WhatsApp responses, and appointment scheduling with AI agents: critical for fast-moving sectors like real estate and education where response speed determines conversion.",
    href: "/ai-agent-automation-services"
  },
  {
    title: "Social Media Marketing",
    description:
      "Build brand authority on LinkedIn and Instagram for your Greater Noida business with targeted content, thought leadership campaigns, and platform-specific engagement strategies.",
    href: "/services#seo-services"
  }
];

const whyGreaterNoida = [
  {
    stat: "6+ Years",
    label: "Digital marketing experience",
    detail: "We have helped tech companies, educational institutions, real estate developers, and startups in Greater Noida grow their digital pipelines."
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
  "Tech Companies and IT Firms",
  "Educational Institutions",
  "Real Estate Developers",
  "Startups and Scaleups",
  "Healthcare and Diagnostics",
  "Event Management Companies",
  "E-commerce and D2C Brands",
  "Professional Service Firms"
];

const faqs: FAQItem[] = [
  {
    question: "Do you work only in Greater Noida or across the entire NCR?",
    answer:
      "We work across Greater Noida, Noida, Delhi, Gurugram, and wider NCR. This page focuses on Greater Noida-specific strategy: local SEO for Greater Noida searches, geo-targeted ad campaigns, and market positioning for businesses based in Greater Noida."
  },
  {
    question: "Which channels work best for real estate businesses in Greater Noida?",
    answer:
      "Real estate businesses in Greater Noida typically benefit most from a combination of Google Search Ads for high-intent buyer queries, Meta Ads with video creatives for awareness and retargeting, and local SEO for Google Maps visibility. AI-powered WhatsApp follow-up automation is also critical: response speed is the single biggest factor in real estate lead conversion."
  },
  {
    question: "How can digital marketing help an educational institution in Greater Noida?",
    answer:
      "Educational institutions in Knowledge Park and across Greater Noida use SEO to rank for course and admission queries, Google Ads to capture students actively searching for admissions, and Meta Ads to retarget website visitors with compelling testimonials and campus content. We have managed admission campaigns for education clients across NCR."
  },
  {
    question: "Is Greater Noida a good market for performance marketing?",
    answer:
      "Yes. Greater Noida's rapid infrastructure development and growing professional population make it a strong market for performance marketing. Both B2C categories like real estate, education, and healthcare, and B2B tech services respond well to targeted Google and Meta campaigns. Competition is lower than central Delhi and Gurugram, meaning cost per lead is often significantly lower."
  },
  {
    question: "What does digital marketing cost for a Greater Noida business?",
    answer:
      "SEO starts from Rs 9,999 per month. Google Ads management starts from Rs 9,999 per month (ad spend is separate). Meta Ads management starts from Rs 9,999 per month. Website development starts from Rs 24,999 per project. AI automation starts from Rs 17,999 per month. We share a detailed custom quote on the free strategy call after reviewing your market and goals."
  },
  {
    question: "Do you serve startups and tech companies in Knowledge Park and Omega zones?",
    answer:
      "Yes. We work with tech companies, startups, and professional service firms across Knowledge Park I, II, III, and IV, as well as businesses in Omega, Alpha, and Gamma zones. Greater Noida's startup ecosystem is growing quickly: early investment in SEO and paid ads now builds a significant organic lead advantage before the market becomes as competitive as central Noida or Gurugram."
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
    "Digital marketing agency serving Greater Noida with SEO, Google Ads, Meta Ads, website development, and AI automation for tech companies, real estate developers, and educational institutions.",
  url: `${siteConfig.domain}/digital-marketing-greater-noida`,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressLocality: "Greater Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201310",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.4744,
    longitude: 77.5040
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
  areaServed: [
    "Greater Noida",
    "Knowledge Park Greater Noida",
    "Alpha Greater Noida",
    "Omega Greater Noida",
    "Expo Mart Greater Noida",
    "Delhi NCR"
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Marketing Services",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SEO Services in Greater Noida" },
      { "@type": "ListItem", position: 2, name: "Google Ads Management Greater Noida" },
      { "@type": "ListItem", position: 3, name: "Meta Ads Facebook Instagram Greater Noida" },
      { "@type": "ListItem", position: 4, name: "Website Development Greater Noida" },
      { "@type": "ListItem", position: 5, name: "AI Agent Automation Greater Noida" }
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
      name: "Digital Marketing in Greater Noida",
      item: `${siteConfig.domain}/digital-marketing-greater-noida`
    }
  ]
};

export default function DigitalMarketingGreaterNoidaPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <PageBanner
        image="https://images.pexels.com/photos/27178418/pexels-photo-27178418.jpeg?auto=compress&cs=tinysrgb&w=1400&q=80"
        imageAlt="Modern airport terminal building India - Digital marketing agency in Greater Noida"
        label="GREATER NOIDA · DELHI NCR"
        heading={
          <>
            Greater Noida digital marketing
            <br />
            for the city
            <br />
            <span style={{ color: "#d4820a" }}>being built now.</span>
          </>
        }
        subtitle="SEO, Google Ads, Meta Ads, conversion-optimised websites, and AI automation for tech companies, real estate developers, and businesses in Greater Noida's booming economy."
        right={<BannerContactRight />}
      />

      {/* Why Greater Noida Context */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Greater Noida Digital Market"
            title="Why Greater Noida businesses need digital marketing now"
            description="Greater Noida is a planned smart city in the middle of an infrastructure and investment boom. The window to establish digital market leadership is open right now."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Infrastructure and investment boom</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Greater Noida is attracting significant investment across real estate, tech parks, and education. Knowledge Park hosts major universities and corporate offices. Expo Mart drives B2B trade activity. Businesses that establish strong digital presence now will lead as the market matures.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Lower competition, faster results</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Search competition in Greater Noida is significantly lower than in central Delhi or Gurugram. This means lower cost per click, faster SEO ranking timelines, and higher return on ad spend: a genuine first-mover advantage for businesses that act now.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Tech and education hub</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                The concentration of tech companies and educational institutions around Knowledge Park and Alpha zones creates a digitally active, research-oriented consumer base. These buyers respond strongly to SEO content, Google Ads, and LinkedIn campaigns.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-ink-900">Real estate and events demand</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Expo Mart's exhibition and events ecosystem drives ongoing B2B traffic from across India. Real estate development near Omega zones and Alpha sectors creates strong demand for digital marketing from both developers and agents competing for buyer attention.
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
              title="Built for Greater Noida's growth market"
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
              title="Proven track record in Greater Noida and NCR"
              description="Real metrics from real client engagements across Greater Noida, Noida, Gurugram, and Delhi NCR."
            />
            <div className="grid grid-cols-2 gap-4">
              {whyGreaterNoida.map((item) => (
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
            title="Digital marketing services for Greater Noida businesses"
            description="Every channel managed under one roof: from SEO to AI automation, all aligned to your growth goals."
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
            title="We work with Greater Noida businesses across all sectors"
            description="Our campaigns have driven measurable growth for these business types in Greater Noida and across NCR."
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
            title="How we start working with Greater Noida businesses"
            description="A clear 4-step onboarding so you know exactly what to expect from day one."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                step: "01",
                title: "Free Strategy Call",
                detail: "We discuss your business, current marketing, target customers in Greater Noida and beyond, and your growth goals. No commitment required."
              },
              {
                step: "02",
                title: "Audit and Roadmap",
                detail: "We audit your website, existing channels, and Greater Noida competitors: then deliver a custom growth roadmap within 48 hours."
              },
              {
                step: "03",
                title: "Campaign Setup",
                detail: "We build campaigns, creatives, and landing pages. Most Greater Noida campaigns go live within 5 to 10 business days."
              },
              {
                step: "04",
                title: "Weekly Reporting",
                detail: "You receive weekly reports covering leads, ad spend, conversions, and recommended next steps for continued growth."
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
            title="What Greater Noida clients say about working with us"
            description="Faster lead generation and lower cost per acquisition: the two outcomes Greater Noida clients report most."
          />
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                metric: "5x",
                label: "More qualified leads",
                detail: "A Greater Noida real estate developer generated 5x more qualified property enquiries after launching a combined SEO and Meta Ads strategy."
              },
              {
                metric: "45%",
                label: "Lower cost per lead",
                detail: "A Knowledge Park tech company reduced their Google Ads cost per lead by 45% after we rebuilt their keyword structure and landing pages."
              },
              {
                metric: "5 days",
                label: "Campaign live in",
                detail: "A Greater Noida educational institution went from brief to live Google Ads admission campaign in under 5 business days."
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
            title="What does digital marketing cost in Greater Noida?"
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
            title="Free guides for Greater Noida business owners"
            description="Practical guides on digital marketing, AI automation, and SEO: written for Indian businesses."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "AI Automation for Small Businesses in India 2026", href: "/blog/ai-automation-small-business-india-2026" },
              { label: "Google Ads vs Meta Ads for Indian Businesses 2026", href: "/blog/google-ads-vs-meta-ads-india-2026" },
              { label: "What to Expect from a Digital Marketing Agency: First 90 Days", href: "/blog/what-to-expect-digital-marketing-agency-90-days" },
              { label: "SEO vs Google Ads: Which Is Better for Your Business?", href: "/blog/seo-vs-google-ads-which-is-better-2026" }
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
            title="Questions from Greater Noida business owners"
            description="Straight answers before we start execution."
          />
          <FAQAccordion items={faqs} />
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink-900 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-4">
            MAYANK DIGITAL LABS · GREATER NOIDA
          </p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
            Ready to grow your Greater Noida business with digital marketing?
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
            Serving Greater Noida · {siteConfig.phone} · {siteConfig.email}
          </p>
        </Container>
      </section>
    </div>
  );
}

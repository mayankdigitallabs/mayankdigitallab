import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { seoKeywords } from "@/data/seo";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PrimaryLink } from "@/components/ui/PrimaryLink";

export const metadata: Metadata = {
  title: "About Mayank Digital Labs",
  description:
    "Mayank Digital Labs is a Gurugram-based digital marketing agency by Mayank Kumar Prajapati with 7+ years, 40+ clients across 12+ countries. SEO, web & AI.",
  keywords: [...seoKeywords.about],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Mayank Digital Labs: Digital Marketing Agency in Gurugram",
    description:
      "Meet the team, process, and values behind Mayank Digital Labs. 40+ clients, 150+ projects, 12+ countries. Founded by Mayank Kumar Prajapati.",
    url: `${siteConfig.domain}/about`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "About Mayank Digital Labs: Digital Marketing Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Mayank Digital Labs",
    description:
      "7+ years of experience in SEO, web development, Google Ads & AI automation. 40+ clients across 12+ countries.",
    images: ["/og-image.png"],
  },
};

const processSteps = [
  {
    title: "Discovery & Audit",
    text: "We audit your current website, channels, market, and conversion journey to identify growth gaps."
  },
  {
    title: "Strategy & Roadmap",
    text: "A custom roadmap aligns channels, priorities, timelines, and measurable performance goals."
  },
  {
    title: "Design & Build / Campaign Setup",
    text: "We execute website design, SEO implementation, and campaign architecture with conversion clarity."
  },
  {
    title: "Launch & Optimize",
    text: "We launch, monitor performance, and iterate rapidly based on user and channel data."
  },
  {
    title: "Reporting & Growth",
    text: "Structured reporting and monthly strategy reviews keep momentum focused on revenue outcomes."
  }
];

const values = [
  { title: "Transparency", text: "Clear communication, honest expectations, and reports that are easy to understand." },
  { title: "ROI Focus", text: "Every activity is mapped to outcomes that matter to your business growth." },
  { title: "Learning", text: "Continuous testing and market feedback shape every strategy cycle." },
  { title: "Speed", text: "Fast execution with tight feedback loops helps you adapt quickly." },
  { title: "Ownership", text: "We treat your goals as our own and stay accountable through every milestone." }
];

const industries = [
  "Real Estate & Property",
  "E-Commerce & Retail",
  "Coaching & Online Education",
  "Healthcare & Wellness",
  "SaaS & Technology",
  "Local Service Businesses",
  "Manufacturing & B2B",
  "Food & Hospitality",
  "Finance & Insurance",
  "Personal Branding",
  "Automotive & Dealerships",
  "Fashion & Lifestyle",
];

const techStack = [
  { category: "Web Development", tools: ["Next.js", "React", "TypeScript", "WordPress", "Shopify", "Webflow", "Tailwind CSS"] },
  { category: "Marketing & Ads", tools: ["Google Ads", "Meta Business Suite", "HubSpot", "Mailchimp", "ActiveCampaign", "Klaviyo"] },
  { category: "Analytics & Tracking", tools: ["Google Analytics 4", "Google Search Console", "Hotjar", "Microsoft Clarity", "GA4 Events"] },
  { category: "AI & Automation", tools: ["n8n", "OpenAI GPT-4o", "Anthropic Claude", "Make.com", "Zapier", "LangChain"] },
  { category: "Design", tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Canva Pro", "Adobe XD"] },
  { category: "SEO Tools", tools: ["Ahrefs", "SEMrush", "Screaming Frog", "Google Search Console", "Surfer SEO"] },
];

const founderSkills = ["SEO Strategy", "Google Ads", "Meta Ads", "Web Development", "AI Automation", "Performance Marketing", "CRO", "Email Marketing"];

/* ── JSON-LD Schemas ── */
const aboutBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
    { "@type": "ListItem", position: 2, name: "About", item: `${siteConfig.domain}/about` }
  ]
};

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${siteConfig.domain}/about#webpage`,
  url: `${siteConfig.domain}/about`,
  name: "About Mayank Digital Labs: Digital Marketing Agency in Gurugram",
  description:
    "Mayank Digital Labs is a full-service digital marketing agency based in Gurugram, India. Founded in 2019 by Mayank Kumar Prajapati, we serve 40+ clients across 12+ countries with SEO, website development, paid ads, AI automation, and social media marketing.",
  isPartOf: { "@id": `${siteConfig.domain}/#website` },
  about: { "@id": `${siteConfig.domain}/#organization` },
  inLanguage: "en",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2"] }
};

const founderPersonSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteConfig.domain}/#founder`,
  name: "Mayank Kumar Prajapati",
  givenName: "Mayank",
  familyName: "Prajapati",
  jobTitle: "Founder & Digital Growth Strategist",
  description:
    "Mayank Kumar Prajapati is the founder of Mayank Digital Labs with 7+ years of hands-on experience in SEO, performance marketing, website development with Next.js and React, and AI agent automation using n8n and LLMs. He helps businesses worldwide grow with data-driven digital strategies.",
  url: `${siteConfig.domain}/about`,
  worksFor: {
    "@type": "Organization",
    "@id": `${siteConfig.domain}/#organization`,
    name: siteConfig.brandName
  },
  knowsAbout: [
    "Search Engine Optimization",
    "Website Development with Next.js and React",
    "Google Ads and PPC Management",
    "Meta Ads and Facebook Advertising",
    "AI Agent Automation with n8n and LLMs",
    "Social Media Marketing Strategy",
    "Email Marketing Automation",
    "Conversion Rate Optimization",
    "Performance Marketing",
    "Digital Growth Strategy for Startups and SMEs"
  ],
  sameAs: [
    "https://linkedin.com/company/mayankdigitallabs",
    "https://instagram.com/mayankdigitallabs"
  ]
};

const aboutOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.domain}/#organization`,
  name: siteConfig.brandName,
  url: siteConfig.domain,
  foundingDate: "2019",
  description:
    "Mayank Digital Labs is a full-service digital marketing and AI automation agency based in Gurugram, India. We help businesses worldwide grow with website development, SEO, Google Ads, Meta Ads, social media marketing, email automation, and AI agent automation.",
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: 2, maxValue: 10 },
  employee: { "@id": `${siteConfig.domain}/#founder` },
  areaServed: "Worldwide",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressLocality: siteConfig.businessLocality,
    addressRegion: siteConfig.businessRegion,
    postalCode: siteConfig.postalCode,
    addressCountry: siteConfig.countryCode
  }
};

export default function AboutPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(founderPersonSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutOrganizationSchema) }} />

      {/* ── HERO ── */}
      <section className="bg-ink-900 pb-16 pt-20 text-white sm:pt-24">
        <Container className="max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_420px]">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">
                About Mayank Digital Labs
              </p>
              <h1 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
                We build digital growth engines for ambitious brands worldwide
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
                Mayank Digital Labs was founded by Mayank Kumar Prajapati - a web developer, SEO strategist, and ads
                specialist with 7+ years of experience helping startups, coaches, local businesses, and growth-stage
                brands scale with digital marketing and AI automation.
              </p>
            </div>
            <div className="relative hidden h-80 overflow-hidden rounded-2xl lg:block">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
                alt="Mayank Digital Labs team working on digital marketing strategy"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ── BY THE NUMBERS ── */}
      <section className="border-b border-slate-200 bg-slate-50 py-14">
        <Container>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { value: "40+", label: "Happy clients worldwide" },
              { value: "150+", label: "Projects delivered" },
              { value: "12+", label: "Countries served" },
              { value: "7 yrs", label: "Industry experience" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="font-heading text-4xl font-bold text-brand-600 sm:text-5xl">{value}</div>
                <div className="mt-2 text-sm font-medium text-slate-600">{label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── OUR STORY ── */}
      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="From projects to predictable growth partnerships"
              description="We started by fixing underperforming websites. Over time, clients needed full-funnel support: SEO, social, paid ads, and lifecycle marketing. Today, Mayank Digital Labs combines all of these into one connected execution model."
            />
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Our focus is simple: help businesses grow with strong digital foundations, data-backed decision
              making, and execution that keeps improving month after month.
            </p>
          </div>
          <Image
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
            alt="Mayank Digital Labs team collaboration and strategy session"
            width={1400}
            height={1000}
            sizes="(max-width: 1024px) 100vw, 50vw"
            quality={72}
            className="h-full w-full rounded-3xl border border-slate-200 object-cover"
          />
        </Container>
      </section>

      {/* ── MEET THE FOUNDER ── */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Founder"
            title="The person behind the work"
            description="Mayank Digital Labs is led hands-on by its founder, not outsourced to a junior team."
          />
          <div className="max-w-2xl">
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-sm">
              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 text-xl font-bold text-white">
                  MK
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-ink-900">Mayank Kumar Prajapati</h3>
                  <p className="mt-1 text-sm font-semibold text-brand-700">Founder & Digital Growth Strategist</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    7+ years of hands-on experience in SEO, performance marketing, website development with
                    Next.js and React, and AI automation with n8n and LLMs. Mayank started building digital
                    systems for local businesses in Delhi NCR and has since grown to serving startups and brands
                    across India, the USA, and the UK.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {founderSkills.map((skill) => (
                      <span key={skill} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── OUR PROCESS ── */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Our Process"
            title="A structured framework for consistent growth"
            description="A repeatable five-step system keeps projects clear, fast, and accountable."
          />
          <div className="grid gap-4 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <article key={step.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-700">Step {index + 1}</p>
                <h3 className="mt-2 text-lg font-semibold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{step.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ── INDUSTRIES WE SERVE ── */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Industries"
            title="Who we help grow"
            description="We have worked with businesses across 12+ industries, delivering measurable digital growth outcomes for each vertical."
          />
          <div className="flex flex-wrap gap-3">
            {industries.map((industry) => (
              <span
                key={industry}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
              >
                <CheckCircle2 className="h-4 w-4 text-brand-600" />
                {industry}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* ── TECHNOLOGY STACK ── */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Technology"
            title="Tools and platforms we work with"
            description="We use best-in-class tools across web development, marketing, AI automation, analytics, and design to deliver consistent results."
          />
          <div className="space-y-8">
            {techStack.map(({ category, tools }) => (
              <div key={category}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                  {category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── VALUES ── */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Values"
            title="How we work with clients"
            description="Our values shape every strategy, recommendation, and delivery sprint."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {values.map((value) => (
              <article key={value.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-ink-900">{value.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{value.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 sm:py-20">
        <Container className="rounded-3xl border border-slate-200 bg-mist-100 p-8 text-center sm:p-10">
          <h2 className="font-heading text-3xl font-semibold text-ink-900 sm:text-4xl">
            Ready to work with Mayank Digital Labs?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Let&apos;s build a growth roadmap for your brand and align channels that drive compounding results.
          </p>
          <div className="mt-6">
            <PrimaryLink href="/contact#lead-form">Get Your Free Growth Plan</PrimaryLink>
          </div>
        </Container>
      </section>
    </div>
  );
}

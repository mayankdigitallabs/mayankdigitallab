import type { Metadata } from "next";
import Image from "next/image";
import { PageBanner, BannerStatsRight } from "@/components/ui/PageBanner";
import { seoKeywords } from "@/data/seo";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { PrimaryLink } from "@/components/ui/PrimaryLink";

export const metadata: Metadata = {
  title: "About Our Digital Marketing Agency",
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
        url: "/opengraph-image",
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
    images: ["/opengraph-image"],
  },
};

const processSteps = [
  {
    num: "01",
    title: "Discovery & Audit",
    text: "We audit your current website, channels, market, and conversion journey to identify growth gaps.",
    color: "from-brand-500 to-brand-600",
  },
  {
    num: "02",
    title: "Strategy & Roadmap",
    text: "A custom roadmap aligns channels, priorities, timelines, and measurable performance goals.",
    color: "from-violet-500 to-violet-600",
  },
  {
    num: "03",
    title: "Design & Build",
    text: "We execute website design, SEO implementation, and campaign architecture with conversion clarity.",
    color: "from-sky-500 to-sky-600",
  },
  {
    num: "04",
    title: "Launch & Optimize",
    text: "We launch, monitor performance, and iterate rapidly based on user and channel data.",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    num: "05",
    title: "Reporting & Growth",
    text: "Structured reporting and monthly strategy reviews keep momentum focused on revenue outcomes.",
    color: "from-amber-500 to-orange-500",
  },
];

const values = [
  { icon: "🔍", title: "Transparency", text: "Clear communication, honest expectations, and reports that are easy to understand.", bg: "bg-blue-50", border: "border-blue-200", iconBg: "bg-blue-100" },
  { icon: "📈", title: "ROI Focus", text: "Every activity is mapped to outcomes that matter to your business growth.", bg: "bg-emerald-50", border: "border-emerald-200", iconBg: "bg-emerald-100" },
  { icon: "🧠", title: "Learning", text: "Continuous testing and market feedback shape every strategy cycle.", bg: "bg-violet-50", border: "border-violet-200", iconBg: "bg-violet-100" },
  { icon: "⚡", title: "Speed", text: "Fast execution with tight feedback loops helps you adapt quickly.", bg: "bg-amber-50", border: "border-amber-200", iconBg: "bg-amber-100" },
  { icon: "🤝", title: "Ownership", text: "We treat your goals as our own and stay accountable through every milestone.", bg: "bg-rose-50", border: "border-rose-200", iconBg: "bg-rose-100" },
];

const industries = [
  { label: "Real Estate & Property", icon: "🏢" },
  { label: "E-Commerce & Retail", icon: "🛍️" },
  { label: "Coaching & Online Education", icon: "🎓" },
  { label: "Healthcare & Wellness", icon: "🏥" },
  { label: "SaaS & Technology", icon: "💻" },
  { label: "Local Service Businesses", icon: "📍" },
  { label: "Manufacturing & B2B", icon: "🏭" },
  { label: "Food & Hospitality", icon: "🍽️" },
  { label: "Finance & Insurance", icon: "💰" },
  { label: "Personal Branding", icon: "✨" },
  { label: "Automotive & Dealerships", icon: "🚗" },
  { label: "Fashion & Lifestyle", icon: "👗" },
];

const techStack = [
  { category: "Web Development", color: "bg-brand-600", tools: ["Next.js", "React", "TypeScript", "WordPress", "Shopify", "Webflow", "Tailwind CSS"] },
  { category: "Marketing & Ads", color: "bg-rose-600", tools: ["Google Ads", "Meta Business Suite", "HubSpot", "Mailchimp", "ActiveCampaign", "Klaviyo"] },
  { category: "Analytics & Tracking", color: "bg-emerald-600", tools: ["Google Analytics 4", "Google Search Console", "Hotjar", "Microsoft Clarity", "GA4 Events"] },
  { category: "AI & Automation", color: "bg-violet-600", tools: ["n8n", "OpenAI GPT-4o", "Anthropic Claude", "Make.com", "Zapier", "LangChain"] },
  { category: "Design", color: "bg-pink-600", tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Canva Pro", "Adobe XD"] },
  { category: "SEO Tools", color: "bg-amber-600", tools: ["Ahrefs", "SEMrush", "Screaming Frog", "Google Search Console", "Surfer SEO"] },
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
    "Mayank Kumar Prajapati is the founder of Mayank Digital Labs with 7+ years of hands-on experience in SEO, performance marketing, website development with Next.js and React, and AI agent automation using n8n and LLMs.",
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
    "https://www.linkedin.com/company/mayankdigital-lab-6847b6401/",
    "https://www.instagram.com/mayankdigitallabs/",
    "https://www.facebook.com/mayankdigitallabs"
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
    "Mayank Digital Labs is a full-service digital marketing and AI automation agency based in Gurugram, India.",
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

      {/* ── BANNER — DO NOT TOUCH ── */}
      <PageBanner
        image="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Mayank Digital Labs team - digital marketing agency"
        label="ABOUT US"
        heading={
          <>
            We build brands that<br />
            <span style={{ color: "#d4820a" }}>rank, convert,</span>
            <br />
            and grow.
          </>
        }
        subtitle="Mayank Digital Labs is founded by Mayank Kumar Prajapati - a web developer and SEO strategist with 7+ years of personal hands-on experience, now serving clients formally as an agency."
        right={
          <BannerStatsRight stats={[
            { value: "40+", label: "Happy Clients Worldwide" },
            { value: "150+", label: "Projects Delivered" },
            { value: "12+", label: "Countries Served" },
            { value: "7 yrs", label: "Industry Experience" },
          ]} />
        }
      />

      {/* ── STATS STRIP ── */}
      <section className="bg-gradient-to-r from-brand-600 via-brand-700 to-brand-800 py-14">
        <Container>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { value: "40+", label: "Happy clients worldwide" },
              { value: "150+", label: "Projects delivered" },
              { value: "12+", label: "Countries served" },
              { value: "7 yrs", label: "Industry experience" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="font-heading text-5xl font-bold text-white sm:text-6xl">{value}</div>
                <div className="mt-2 text-sm font-medium text-blue-100 tracking-wide">{label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── OUR STORY ── */}
      <section className="overflow-hidden bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700">
                Our Story
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                From projects to predictable<br />growth partnerships
              </h2>
              <div className="mt-4 h-1 w-14 rounded-full" style={{ background: "#d4820a" }} />
              <p className="mt-6 text-base leading-relaxed text-slate-600">
                We started by fixing underperforming websites. Over time, clients needed full-funnel support: SEO, social, paid ads, and lifecycle marketing. Today, Mayank Digital Labs combines all of these into one connected execution model.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Our focus is simple: help businesses grow with strong digital foundations, data-backed decision making, and execution that keeps improving month after month.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                {["Founded 2019", "Gurugram-based", "Serving 12+ Countries"].map((tag) => (
                  <span key={tag} className="flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
                    <span className="h-2 w-2 rounded-full bg-brand-500" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-brand-100 opacity-40 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-amber-100 opacity-40 blur-3xl" />
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
                alt="Mayank Digital Labs team collaboration"
                width={700}
                height={500}
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={80}
                className="relative w-full rounded-3xl object-cover shadow-xl ring-1 ring-slate-200"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ── MEET THE FOUNDER ── */}
      <section className="bg-gradient-to-br from-slate-900 via-[#0d1633] to-slate-900 py-16 sm:py-20">
        <Container>
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full border border-blue-700 bg-blue-900/40 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-300">
              Founder
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">The person behind the work</h2>
            <p className="mt-3 text-slate-400">Mayank Digital Labs is led hands-on by its founder, not outsourced to a junior team.</p>
          </div>

          <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm sm:p-10">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-2xl font-bold text-white shadow-lg">
                MK
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Mayank Kumar Prajapati</h3>
                <p className="mt-1 font-mono text-[12px] uppercase tracking-widest" style={{ color: "#d4820a" }}>
                  Founder &amp; Digital Growth Strategist
                </p>
              </div>
            </div>
            <p className="mt-6 text-base leading-relaxed text-slate-300">
              Mayank Kumar Prajapati brings 7+ years of personal hands-on experience in SEO, performance marketing, website development with Next.js and React, and AI automation with n8n and LLMs. He started building digital systems for local businesses in Delhi NCR in 2019 and has since grown to serving startups and brands across India, the USA, and the UK.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {founderSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── OUR PROCESS ── */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full border border-slate-300 bg-white px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500">
              Our Process
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
              A structured framework for consistent growth
            </h2>
            <p className="mt-3 text-slate-500">A repeatable five-step system keeps projects clear, fast, and accountable.</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => (
              <div key={step.num} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md">
                <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${step.color} font-mono text-sm font-bold text-white shadow`}>
                  {step.num}
                </div>
                <h3 className="font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── INDUSTRIES WE SERVE ── */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
              Industries
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">Who we help grow</h2>
            <p className="mt-3 text-slate-500">
              We have worked across 12+ industries, delivering measurable digital growth for each vertical.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {industries.map(({ label, icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              >
                <span>{icon}</span>
                {label}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* ── TECHNOLOGY STACK ── */}
      <section className="bg-slate-900 py-16 sm:py-20">
        <Container>
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full border border-blue-700 bg-blue-900/40 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-300">
              Technology
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">
              Tools and platforms we work with
            </h2>
            <p className="mt-3 text-slate-400">
              Best-in-class tools across web development, marketing, AI automation, analytics, and design.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {techStack.map(({ category, color, tools }) => (
              <div key={category} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className={`mb-4 inline-block rounded-lg ${color} px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-white`}>
                  {category}
                </div>
                <div className="flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-300"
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
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full border border-violet-200 bg-violet-50 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-violet-700">
              Values
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">How we work with clients</h2>
            <p className="mt-3 text-slate-500">Our values shape every strategy, recommendation, and delivery sprint.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {values.map((value) => (
              <div
                key={value.title}
                className={`flex flex-col rounded-2xl border ${value.border} ${value.bg} p-6 transition hover:shadow-md`}
              >
                <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${value.iconBg} text-2xl`}>
                  {value.icon}
                </div>
                <h3 className="font-semibold text-slate-900">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{value.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 py-20 sm:py-24">
        <Container className="text-center">
          <span className="inline-block rounded-full border border-blue-400/40 bg-white/10 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-200">
            Work With Us
          </span>
          <h2 className="mt-5 font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Ready to work with<br />Mayank Digital Labs?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-blue-100">
            Let&apos;s build a growth roadmap for your brand and align channels that drive compounding results.
          </p>
          <div className="mt-8">
            <a
              href="/contact#lead-form"
              className="inline-block rounded-xl px-8 py-4 text-base font-bold text-white shadow-lg transition hover:opacity-90"
              style={{ background: "#d4820a" }}
            >
              Get Your Free Growth Plan →
            </a>
          </div>
          <p className="mt-4 text-sm text-blue-200">No commitment. Free 30-minute strategy call.</p>
        </Container>
      </section>
    </div>
  );
}

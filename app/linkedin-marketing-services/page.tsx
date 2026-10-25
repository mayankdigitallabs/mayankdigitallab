import type { Metadata } from "next";
import Link from "next/link";
import { UserCircle, Building2, PenLine, Target, Users, BarChart3 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { FAQItem } from "@/lib/types";
import { siteConfig } from "@/data/site";
import { PageBanner, BannerContactRight } from "@/components/ui/PageBanner";

const description =
  "LinkedIn marketing services for B2B brands: company page, founder content, LinkedIn Ads and lead generation to reach decision makers. From INR 7,999 a month.";

export const metadata: Metadata = {
  title: "LinkedIn Marketing Services",
  description,
  keywords: [
    "linkedin marketing services",
    "linkedin marketing agency",
    "b2b linkedin marketing",
    "linkedin ads agency",
    "linkedin lead generation services",
    "linkedin marketing agency india",
    "linkedin marketing company"
  ],
  alternates: { canonical: "/linkedin-marketing-services" },
  openGraph: {
    title: "LinkedIn Marketing Services for B2B | Mayank Digital Labs",
    description,
    url: `${siteConfig.domain}/linkedin-marketing-services`,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "LinkedIn Marketing Services | Mayank Digital Labs",
    description
  }
};

const services = [
  {
    icon: Building2,
    title: "Company Page Management",
    description:
      "Profile optimisation, a monthly content calendar and regular posts that show what you do and who you do it for."
  },
  {
    icon: UserCircle,
    title: "Founder and Leadership Content",
    description:
      "Posts written in your voice for founders and leaders, since personal profiles usually reach far more people than company pages."
  },
  {
    icon: PenLine,
    title: "Carousels and Thought Leadership",
    description:
      "Carousels, short articles and case-study posts designed in-house that explain your expertise and build trust with buyers."
  },
  {
    icon: Target,
    title: "LinkedIn Ads",
    description:
      "Sponsored content, lead gen forms and retargeting aimed at decision makers by job title, seniority, company size and industry."
  },
  {
    icon: Users,
    title: "Lead Generation",
    description:
      "Lead gen forms connected to your CRM, with automated follow-ups by email or WhatsApp so warm leads are not left waiting."
  },
  {
    icon: BarChart3,
    title: "Monthly Reporting",
    description:
      "Followers, reach, engagement, leads and cost per lead each month, with what we will change next."
  }
];

const faqs: FAQItem[] = [
  {
    question: "What are LinkedIn marketing services?",
    answer:
      "LinkedIn marketing services cover managing your company page and leadership profiles, creating posts and carousels, running LinkedIn Ads, and capturing leads. The goal is to reach business decision makers and turn them into sales conversations."
  },
  {
    question: "How much do LinkedIn marketing services cost?",
    answer:
      "Our LinkedIn content management starts at INR 7,999 a month for one platform, and INR 14,999 a month for a fuller content plan. LinkedIn Ads management is quoted on scope, and your ad budget is paid directly to LinkedIn."
  },
  {
    question: "Is LinkedIn marketing worth it for B2B companies in India?",
    answer:
      "For B2B firms that sell to companies, usually yes. LinkedIn lets you target by job title and company size, which other platforms cannot do as precisely. Clicks cost more than on Meta, so it works best when each customer is worth a lot."
  },
  {
    question: "How long does LinkedIn marketing take to show results?",
    answer:
      "LinkedIn Ads can bring leads in the first few weeks. Organic growth from page and founder content is slower, typically three to six months of consistent posting before it brings steady inbound enquiries."
  },
  {
    question: "Do you write posts for founders' personal profiles?",
    answer:
      "Yes. We interview you, draft posts in your voice and send them for approval before anything is published. You stay in control of what goes out under your name."
  }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer }
  }))
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "LinkedIn Marketing Services",
  serviceType: "LinkedIn Marketing",
  provider: {
    "@type": "LocalBusiness",
    name: siteConfig.brandName,
    url: siteConfig.domain,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122022",
      addressCountry: "IN"
    },
    telephone: siteConfig.phone
  },
  areaServed: ["India", "Delhi NCR", "Worldwide"],
  offers: { "@type": "Offer", priceCurrency: "INR", price: "7999", description: "LinkedIn content management, monthly" }
};

export default function LinkedInMarketingServicesPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <PageBanner
        image="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1400"
        imageAlt="LinkedIn marketing services team planning B2B content"
        label="LINKEDIN MARKETING · B2B"
        heading={<>LinkedIn marketing<br />services that reach<br /><span style={{ color: "#d4820a" }}>decision makers.</span></>}
        subtitle="Company page, founder content, LinkedIn Ads and lead generation for B2B companies in India and abroad."
        right={<BannerContactRight />}
      />

      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Why LinkedIn"
            title="Why B2B companies invest in LinkedIn marketing"
            description="LinkedIn is where buyers at other businesses research suppliers and the people behind them."
          />
          <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-600 leading-relaxed space-y-4">
            <p>
              <strong>LinkedIn marketing services</strong> help B2B companies get in front of the people who sign off on purchases. Content builds trust over time, and LinkedIn Ads let you target by job title, seniority, company size and industry.
            </p>
            <p>
              We have used LinkedIn alongside SEO for B2B clients, including a financial consulting firm whose qualified leads grew after a combined LinkedIn and SEO programme. See the <Link href="/portfolio/finedge-b2b-demand" className="text-brand-700 underline">FinEdge Advisory case study</Link>.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="What our LinkedIn marketing services include"
            description="Organic content and paid ads, run together."
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-ink-900">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Our Process"
            title="How we run LinkedIn marketing"
            description="A simple monthly rhythm you can follow."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { step: "01", title: "Profile and Page Audit", detail: "We review your company page and leadership profiles, and fix headlines, banners and About sections." },
              { step: "02", title: "Audience and Content Plan", detail: "We define your buyer by role and industry, then plan a month of posts and carousels." },
              { step: "03", title: "Publish and Engage", detail: "Posts go out on schedule after your approval, and we track which topics bring engagement." },
              { step: "04", title: "Ads and Lead Capture", detail: "When you are ready, we add LinkedIn Ads and lead forms connected to your CRM." }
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

      <section className="bg-white py-12 sm:py-14">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="Related" title="Related services and guides" />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "LinkedIn Marketing for B2B in Delhi NCR", href: "/blog/linkedin-marketing-b2b-delhi-ncr" },
              { label: "Social Media Pricing", href: "/pricing?category=social-media" },
              { label: "Advertising Agency in Gurgaon", href: "/advertising-agency-gurgaon" },
              { label: "B2B Lead Generation in India", href: "/blog/b2b-lead-generation-india-2026" },
              { label: "AI Chatbot and CRM Automation", href: "/ai-chatbot-crm-automation" },
              { label: "Book Free Strategy Call", href: "/contact#lead-form" }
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

      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="LinkedIn marketing questions" description="Cost, timelines and how we work." />
          <FAQAccordion items={faqs} />
        </Container>
      </section>

      <section className="bg-ink-900 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-4">FREE LINKEDIN AUDIT</p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">Get a free review of your LinkedIn presence</h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            We review your company page and founder profile, and send three changes that will help you reach more of the right buyers.
          </p>
          <div className="mt-8">
            <PrimaryLink href="/contact#lead-form">Get Free LinkedIn Audit →</PrimaryLink>
          </div>
          <p className="mt-4 text-xs text-slate-400">📍 Sector 39, Gurugram · {siteConfig.phone}</p>
        </Container>
      </section>
    </div>
  );
}

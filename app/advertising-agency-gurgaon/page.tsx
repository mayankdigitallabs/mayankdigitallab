import type { Metadata } from "next";
import Link from "next/link";
import { Search, Megaphone, Palette, Video, BarChart3, Linkedin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { FAQItem } from "@/lib/types";
import { siteConfig } from "@/data/site";
import { PageBanner, BannerContactRight } from "@/components/ui/PageBanner";

const description =
  "Advertising agency in Gurgaon for Google, Meta, YouTube and LinkedIn ads with creatives made in-house. Plan, design and run campaigns that bring real leads.";

export const metadata: Metadata = {
  title: "Advertising Agency in Gurgaon",
  description,
  keywords: [
    "advertising agency in gurgaon",
    "advertising agencies in gurgaon",
    "advertising companies in gurgaon",
    "ad agency in gurgaon",
    "ad agency gurgaon",
    "creative agency in gurgaon",
    "digital advertising agency gurugram"
  ],
  alternates: { canonical: "/advertising-agency-gurgaon" },
  openGraph: {
    title: "Advertising Agency in Gurgaon (Gurugram) | Mayank Digital Labs",
    description,
    url: `${siteConfig.domain}/advertising-agency-gurgaon`,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Advertising Agency in Gurgaon | Mayank Digital Labs",
    description
  }
};

const services = [
  {
    icon: Search,
    title: "Google Search and Display Ads",
    description:
      "Reach people in Gurgaon and across India at the moment they search for what you sell, plus display and remarketing to bring them back."
  },
  {
    icon: Megaphone,
    title: "Meta Ads (Facebook and Instagram)",
    description:
      "Targeted campaigns for lead generation, store visits and online sales, with audiences built from location, interests and your own customer lists."
  },
  {
    icon: Video,
    title: "YouTube and Reels Ads",
    description:
      "Short video ads and reels edited in-house, run on YouTube, Instagram and Facebook to build reach and remarket to engaged viewers."
  },
  {
    icon: Linkedin,
    title: "LinkedIn Ads for B2B",
    description:
      "Reach decision makers by job title, company size and industry when you sell to businesses rather than consumers."
  },
  {
    icon: Palette,
    title: "Ad Creatives and Branding",
    description:
      "Ad copy, static creatives, carousels and brand visuals designed by our own team, so every campaign looks consistent and on-brand."
  },
  {
    icon: BarChart3,
    title: "Tracking and Weekly Reports",
    description:
      "Conversion tracking on calls, forms, WhatsApp and sales, with a weekly report on spend, leads and cost per lead across every platform."
  }
];

const faqs: FAQItem[] = [
  {
    question: "What does an advertising agency in Gurgaon do?",
    answer:
      "An advertising agency plans where to advertise, creates the ads and manages the budget. Mayank Digital Labs focuses on digital advertising: Google, Meta, YouTube and LinkedIn ads, with creatives, landing pages and tracking handled by the same team in Gurgaon."
  },
  {
    question: "Do you handle outdoor, print or TV advertising?",
    answer:
      "No. We are a digital advertising agency. We design brochures and print creatives, but we do not book hoardings, newspaper or TV slots. If you need offline media buying, we can plan the digital side to work alongside your media partner."
  },
  {
    question: "How much does advertising with an agency in Gurgaon cost?",
    answer:
      "Our ads management fee starts at INR 9,999 a month for ad spend up to INR 40,000, and INR 19,999 a month for spend up to INR 1,00,000. Your ad budget is paid directly to Google, Meta or LinkedIn. Creative design projects start from INR 14,999."
  },
  {
    question: "How quickly can ads go live?",
    answer:
      "Most campaigns go live within 3 to 7 business days once we have account access, your offer and brand assets. The first two to four weeks are spent testing creatives and audiences before we scale what works."
  },
  {
    question: "Do I own the ad accounts and creatives?",
    answer:
      "Yes. Ad accounts are created in your name or shared with us through your Business Manager, and all creatives we make for your campaigns are yours to keep."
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
  name: "Digital Advertising Agency in Gurgaon",
  serviceType: "Digital Advertising",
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
  areaServed: ["Gurgaon", "Gurugram", "Delhi NCR", "India"]
};

export default function AdvertisingAgencyGurgaonPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <PageBanner
        image="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1400"
        imageAlt="Advertising agency in Gurgaon planning a digital ad campaign"
        label="ADVERTISING · GURGAON · DELHI NCR"
        heading={<>Advertising agency<br />in Gurgaon for ads<br /><span style={{ color: "#d4820a" }}>that bring leads.</span></>}
        subtitle="Google, Meta, YouTube and LinkedIn advertising for businesses in Gurgaon (Gurugram) and Delhi NCR, with creatives, landing pages and tracking under one roof."
        right={<BannerContactRight />}
      />

      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Who We Are"
            title="A digital advertising agency based in Gurgaon"
            description="We plan, design and run paid campaigns online, and judge them by leads and sales, not impressions."
          />
          <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-600 leading-relaxed space-y-4">
            <p>
              Mayank Digital Labs is an <strong>advertising agency in Gurgaon</strong> focused on digital channels. Our office is in Sector 39, Gurugram, and we run ads for local businesses in Gurgaon and Delhi NCR as well as brands selling across India.
            </p>
            <p>
              Strategy, ad creatives, landing pages and reporting all sit with one team. That means the person writing your ads can see which ones bring leads, and change them the same week.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="Advertising services for Gurgaon businesses"
            description="Every major digital ad platform, with creatives made in-house."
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
            title="How we run an ad campaign"
            description="From brief to results in four steps."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { step: "01", title: "Brief and Audit", detail: "We learn your offer, customers and margins, and audit any ads you already run." },
              { step: "02", title: "Plan and Creatives", detail: "We choose platforms and budget split, then write and design the first set of ads." },
              { step: "03", title: "Launch with Tracking", detail: "Conversion tracking goes in before launch, so every lead is counted from day one." },
              { step: "04", title: "Test and Scale", detail: "We test creatives and audiences weekly and move budget to what brings the cheapest leads." }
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
          <SectionHeading eyebrow="Related Services" title="Related services in Gurgaon" />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "Google Ads Agency in Gurgaon", href: "/google-ads-agency-gurugram" },
              { label: "Digital Marketing Agency in Gurgaon", href: "/digital-marketing-agency-gurugram" },
              { label: "LinkedIn Marketing Services", href: "/linkedin-marketing-services" },
              { label: "Performance Marketing Agency India", href: "/performance-marketing-agency-india" },
              { label: "Graphic Design Services", href: "/graphic-design-services" },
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
          <SectionHeading eyebrow="FAQ" title="Advertising questions from Gurgaon businesses" description="What we do, what we do not, and what it costs." />
          <FAQAccordion items={faqs} />
        </Container>
      </section>

      <section className="bg-ink-900 py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-4">FREE STRATEGY CALL</p>
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">Plan your next ad campaign with us</h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            In a free 30-minute call we look at your offer and current ads, and suggest the platforms and budget most likely to bring leads.
          </p>
          <div className="mt-8">
            <PrimaryLink href="/contact#lead-form">Book Free Strategy Call →</PrimaryLink>
          </div>
          <p className="mt-4 text-xs text-slate-400">📍 Sector 39, Gurugram · {siteConfig.phone}</p>
        </Container>
      </section>
    </div>
  );
}

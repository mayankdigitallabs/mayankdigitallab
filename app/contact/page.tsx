import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, CalendarDays } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactFaqs } from "@/data/faqs";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Mayank Digital Labs",
  description:
    "Contact Mayank Digital Labs in Gurugram for SEO, Google Ads, web development & AI automation. Book a free 30-min strategy call with our experts today.",
  keywords: [
    "contact digital marketing agency gurugram",
    "hire seo agency gurugram",
    "book free strategy call digital marketing",
    "digital marketing consultant gurugram",
    "website development quote gurugram",
    "google ads agency contact india",
    "ai automation agency contact india",
    "mayank digital labs contact",
    "digital marketing agency near me contact",
    "free website audit india"
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact SEO & Ads Agency in Gurugram | Mayank Digital Labs",
    description:
      "Talk to our Gurugram team for SEO, Google Ads, website, and automation support. Free strategy call and response within 24 hours.",
    url: `${siteConfig.domain}/contact`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact Mayank Digital Labs: Book a Free Strategy Call",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Digital Marketing Agency in Gurugram",
    description:
      "Book your free strategy call for SEO, ads, websites, and AI automation with our Gurugram team.",
    images: ["/og-image.png"],
  },
};

const contactBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${siteConfig.domain}/contact` }
  ]
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${siteConfig.domain}/contact#webpage`,
  url: `${siteConfig.domain}/contact`,
  name: "Contact Mayank Digital Labs",
  description:
    "Contact Mayank Digital Labs to book a free strategy call for SEO, Google Ads, website development, and AI automation. Response within 24 hours.",
  isPartOf: { "@id": `${siteConfig.domain}/#website` },
  about: { "@id": `${siteConfig.domain}/#organization` },
  inLanguage: "en"
};

const contactLocalBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteConfig.domain}/#localbusiness`,
  name: siteConfig.brandName,
  url: siteConfig.domain,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  image: `${siteConfig.domain}/og-image.png`,
  priceRange: "$$",
  currenciesAccepted: "INR, USD",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: siteConfig.workingHoursSchema.opens,
      closes: siteConfig.workingHoursSchema.closes
    }
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sector 39, Kanhai More",
    addressLocality: siteConfig.businessLocality,
    addressRegion: siteConfig.businessRegion,
    postalCode: siteConfig.postalCode,
    addressCountry: siteConfig.countryCode
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "28.4595",
    longitude: "77.0266"
  },
  hasMap: `https://maps.google.com/?q=${encodeURIComponent(siteConfig.mapEmbedQuery)}`,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "40",
    bestRating: "5",
    worstRating: "1"
  }
};

const contactFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: contactFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer }
  }))
};

export default function ContactPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactLocalBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactFaqSchema) }} />

      <section className="bg-ink-900 pb-16 pt-20 text-white sm:pt-24">
        <Container className="max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_420px]">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">
                Contact
              </p>
              <h1 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl">
                Let&apos;s Build Your Next Growth Engine
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
                Share your goals, current marketing challenges, and growth targets. We&apos;ll respond with a practical
                roadmap tailored to your business.
              </p>
            </div>
            <div className="relative hidden h-80 overflow-hidden rounded-2xl lg:block">
              <Image
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
                alt="Contact Mayank Digital Labs for digital marketing and AI automation services"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Calendly quick-book strip */}
      <section className="border-b border-slate-100 bg-brand-50 py-8">
        <Container className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">Skip the wait</p>
            <p className="mt-1 text-lg font-semibold text-ink-900">
              Prefer to book a slot directly? Pick a time that works for you.
            </p>
          </div>
          <a
            href={siteConfig.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-brand-700"
          >
            <CalendarDays className="h-4 w-4" />
            Book a Call on Calendly
          </a>
        </Container>
      </section>

      <section id="lead-form" className="py-16 sm:py-20">
        <Container className="grid gap-10 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="order-2 xl:order-1">
            <LeadForm />
          </div>
          <aside className="order-1 space-y-6 xl:order-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
              <SectionHeading
                eyebrow="Contact Details"
                title="Primary contact information"
                description="Reach us through phone, email, or form submission."
              />
              <ul className="space-y-4 text-sm text-slate-600">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{siteConfig.address}</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="hover:text-brand-700">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-700">
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{siteConfig.workingHours}</span>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
              <iframe
                title="Mayank Digital Labs Office Map Placeholder"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.mapEmbedQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Quick FAQ"
            title="Common questions before we begin"
            description="If you need more details, include your question in the form above."
          />
          <FAQAccordion items={contactFaqs} />
        </Container>
      </section>
    </div>
  );
}


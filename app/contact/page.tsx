import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, CalendarDays } from "lucide-react";
import { PageBanner, BannerContactRight, BannerStatsRight } from "@/components/ui/PageBanner";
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

      <PageBanner
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Contact Mayank Digital Labs - digital marketing agency Gurugram"
        label="GET IN TOUCH"
        heading={
          <>
            Speak to the team<br />
            growing your<br />
            <span style={{ color: "#d4820a", whiteSpace: "nowrap" }}>digital brand.</span>
          </>
        }
        subtitle="Tell us about your business goals and marketing challenges. We reply within one business day with a practical roadmap."
        right={<BannerContactRight />}
      />

      {/* Quick-contact strip: Calendly + WhatsApp */}
      <section className="border-b border-slate-100 bg-brand-50 py-8">
        <Container className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">Skip the wait</p>
            <p className="mt-1 text-lg font-semibold text-ink-900">
              Book a call or chat on WhatsApp — whichever is quicker for you.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={siteConfig.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-brand-700"
            >
              <CalendarDays className="h-4 w-4" />
              Book a Call
            </a>
            <a
              href={`https://wa.me/${siteConfig.phone.replace(/\D/g, "")}?text=Hi%20Mayank%2C%20I%20found%20your%20website%20and%20would%20like%20to%20discuss%20my%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-[#1ebe5d]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Mayank
            </a>
          </div>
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


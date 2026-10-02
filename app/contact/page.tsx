import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, CalendarDays } from "lucide-react";
import { PageBanner, BannerContactRight } from "@/components/ui/PageBanner";
import { LeadForm } from "@/components/forms/LeadForm";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Container } from "@/components/ui/Container";
import { contactFaqs } from "@/data/faqs";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us: Free Strategy Call",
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
        url: "/opengraph-image",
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
    images: ["/opengraph-image"],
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
  image: `${siteConfig.domain}/opengraph-image`,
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
  hasMap: `https://maps.google.com/?q=${encodeURIComponent(siteConfig.mapEmbedQuery)}`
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

const whatsappHref = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}?text=Hi%20Mayank%2C%20I%20found%20your%20website%20and%20would%20like%20to%20discuss%20my%20project.`;

const contactItems = [
  {
    icon: MapPin,
    label: "Office",
    value: siteConfig.address,
    href: undefined as string | undefined,
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Clock,
    label: "Hours",
    value: siteConfig.workingHours,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactLocalBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactFaqSchema) }} />

      {/* ── BANNER — untouched ── */}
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

      {/* ── QUICK-CONTACT STRIP ── */}
      <section className="bg-[#0d1633] py-10">
        <div
          className="pointer-events-none absolute inset-0 hidden"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(99,102,241,0.12) 1px, transparent 0)", backgroundSize: "28px 28px" }}
        />
        <Container className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: "#d4820a" }}>
                Skip the Wait
              </span>
              <div className="h-px w-11" style={{ background: "#d4820a" }} />
            </div>
            <p className="font-heading text-2xl font-bold text-white sm:text-3xl">
              Connect instantly, no forms needed
            </p>
            <p className="mt-1 text-sm text-slate-400">Response within one business day guaranteed.</p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={siteConfig.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition hover:brightness-110"
              style={{ background: "linear-gradient(135deg, #d4820a, #b06008)", boxShadow: "0 6px 24px rgba(212,130,10,0.35)" }}
            >
              <CalendarDays className="h-4 w-4" />
              Book a Call
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#25D366]/10 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#25D366] hover:border-[#25D366]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Mayank
            </a>
          </div>
        </Container>
      </section>

      {/* ── LEAD FORM + CONTACT INFO ── */}
      <section id="lead-form" className="bg-slate-50 py-20 sm:py-24">
        <Container className="grid gap-10 xl:grid-cols-[1.1fr_0.9fr]">

          {/* Form */}
          <div className="order-2 xl:order-1">
            <div className="rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">
              <div className="mb-8">
                <div className="mb-4 flex items-center gap-3.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: "#d4820a" }}>
                    Send a Message
                  </span>
                  <div className="h-px w-11" style={{ background: "#d4820a" }} />
                </div>
                <h2 className="font-heading text-3xl font-bold text-ink-900">
                  Tell us about your project
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  We reply within 24 hours with a tailored growth plan — no generic templates.
                </p>
              </div>
              <LeadForm />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="order-1 space-y-6 xl:order-2">

            {/* Dark contact info card */}
            <div
              className="rounded-3xl border border-white/[0.07] p-8"
              style={{ background: "linear-gradient(135deg, #0d1633 0%, #090e1e 100%)" }}
            >
              <div className="mb-2 flex items-center gap-3.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: "#d4820a" }}>
                  Contact Details
                </span>
                <div className="h-px w-11" style={{ background: "#d4820a" }} />
              </div>
              <h3 className="mb-7 font-heading text-2xl font-bold text-white">
                Direct contact
              </h3>

              <div className="space-y-5">
                {contactItems.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{ background: "rgba(212,130,10,0.12)", border: "1px solid rgba(212,130,10,0.25)", color: "#d4820a" }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</p>
                      {href ? (
                        <a href={href} className="mt-0.5 text-sm text-slate-200 transition hover:text-[#d4820a]">
                          {value}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-sm text-slate-200">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="my-7 h-px bg-white/[0.07]" />

              {/* Quick action buttons */}
              <div className="flex flex-col gap-3">
                <a
                  href={siteConfig.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white transition hover:brightness-110"
                  style={{ background: "linear-gradient(135deg, #d4820a, #b06008)" }}
                >
                  <CalendarDays className="h-4 w-4" />
                  Schedule a Free Strategy Call
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm font-semibold text-white/70 transition hover:border-[#25D366]/50 hover:bg-[#25D366]/10 hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-md">
              <iframe
                title="Mayank Digital Labs Office Location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.mapEmbedQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </Container>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-white py-20 sm:py-24">
        <Container className="max-w-4xl">
          <div className="mb-12">
            <div className="mb-5 flex items-center gap-3.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: "#d4820a" }}>
                Quick FAQ
              </span>
              <div className="h-px w-11" style={{ background: "#d4820a" }} />
            </div>
            <h2 className="font-heading text-5xl font-bold text-ink-900 sm:text-6xl">
              Common questions <span style={{ color: "#d4820a" }}>before we begin</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-500">
              If you need more details, include your question in the form above.
            </p>
          </div>
          <FAQAccordion items={contactFaqs} />
        </Container>
      </section>
    </div>
  );
}


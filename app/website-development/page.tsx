import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import { globalCities } from "@/data/global-locations";
import { siteConfig } from "@/data/site";

const canonicalUrl = `${siteConfig.domain}/website-development`;
const description =
  "Website development company serving businesses in 55 countries: B2B, B2C, e-commerce and SaaS sites with SEO, AEO and GEO built in. Plans from USD $300.";

export const metadata: Metadata = {
  title: "Website Development Worldwide",
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: "Website Development Company Worldwide | 55 Countries",
    description,
    url: canonicalUrl,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Website development company worldwide" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development Company Worldwide | 55 Countries",
    description,
    images: ["/opengraph-image"],
  },
};

export default function WebsiteDevelopmentHubPage() {
  const byCountry = new Map<string, { country: string; cities: typeof globalCities }>();
  for (const c of globalCities) {
    const entry = byCountry.get(c.countrySlug) ?? { country: c.country, cities: [] };
    entry.cities.push(c);
    byCountry.set(c.countrySlug, entry);
  }
  const groups = [...byCountry.values()].sort(
    (a, b) => b.cities.length - a.cities.length || a.country.localeCompare(b.country)
  );

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: "Website Development Worldwide",
        description,
        inLanguage: "en",
        isPartOf: { "@id": `${siteConfig.domain}/#website` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2"] },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.domain}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.domain}/services` },
          { "@type": "ListItem", position: 3, name: "Website Development Worldwide", item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-ink-900 to-[#1a1208] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-600/25 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6">
          <nav className="mb-6 flex items-center gap-2 font-mono text-xs text-slate-400" aria-label="Breadcrumb">
            <Link href="/" className="transition hover:text-brand-300">Home</Link>
            <span>›</span>
            <Link href="/services" className="transition hover:text-brand-300">Services</Link>
            <span>›</span>
            <span className="text-slate-300">Website Development Worldwide</span>
          </nav>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-200">
            <Globe2 className="h-3.5 w-3.5" /> {groups.length} countries · {globalCities.length} cities
          </div>
          <h1 className="mb-5 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Website Development Company Worldwide
          </h1>
          <p className="max-w-2xl text-lg text-slate-300">
            B2B, B2C, e-commerce and SaaS websites for businesses in {groups.length} countries, delivered remotely with SEO,
            AEO and GEO built in. Pick your country and city below.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="mdl-aeo-answer mb-14 rounded-2xl border-l-4 border-brand-500 bg-brand-50/60 p-5">
          <p className="text-base leading-relaxed text-slate-800">
            <strong>Quick answer:</strong> Mayank Digital Labs builds websites for businesses in {groups.length} countries on
            Shopify, WordPress or custom React/Next.js. Plans start at USD $300 per project, delivered in 3-4 weeks with
            async, time-zone-friendly communication.
          </p>
        </div>

        <h2 className="mb-8 font-heading text-3xl font-bold text-ink-900">Choose your country</h2>
        <div className="space-y-10">
          {groups.map((g) => (
            <section key={g.country}>
              <h3 className="mb-3 font-heading text-xl font-semibold text-ink-900">{g.country}</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {g.cities.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/website-development/${c.slug}`}
                    className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md"
                  >
                    <span className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">
                      Website Developer in {c.city}
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

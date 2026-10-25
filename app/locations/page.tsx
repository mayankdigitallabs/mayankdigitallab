import type { Metadata } from "next";
import Link from "next/link";
import { locations, locationPages } from "@/data/location-pages";
import { defaultOgImage, siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageBanner, BannerStatsRight } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "Cities & Districts We Serve in India",
  description:
    "Mayank Digital Labs serves businesses across every state and union territory in India - 600+ cities and districts covered for SEO, web development, and digital marketing.",
  alternates: { canonical: "/locations" },
  openGraph: {
    images: [defaultOgImage],
    title: "Cities & Districts We Serve in India | Mayank Digital Labs",
    description:
      "Browse every city and district across India where Mayank Digital Labs delivers SEO, web development, and digital marketing services.",
    url: `${siteConfig.domain}/locations`,
    type: "website",
    locale: "en_US",
    siteName: "Mayank Digital Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cities & Districts We Serve in India | Mayank Digital Labs",
    description:
      "Browse every city and district across India where Mayank Digital Labs delivers SEO, web development, and digital marketing services.",
  },
};

// Preferred service order to link to from this directory - falls back down
// the list if a city's flagship slug was excluded (see DEDICATED_PAGE_SLUGS
// in data/location-pages.ts) in favour of its own standalone page.
const PREFERRED_SERVICE_ORDER = [
  "digital-marketing",
  "seo-agency",
  "web-developer",
  "google-ads",
];

function representativeSlugFor(citySlug: string): string | null {
  const pagesForCity = locationPages.filter(p => p.location.citySlug === citySlug);
  if (pagesForCity.length === 0) return null;
  for (const svcSlug of PREFERRED_SERVICE_ORDER) {
    const match = pagesForCity.find(p => p.service.slug === svcSlug);
    if (match) return match.slug;
  }
  return pagesForCity[0].slug;
}

// A handful of cities only exist as their own dedicated route (not generated
// by the [location-service] template) - link those directly instead.
const DEDICATED_ROUTES: Record<string, string> = {
  gurugram: "digital-marketing-agency-gurugram",
  saket: "digital-marketing-agency-saket",
};

export default function LocationsPage() {
  const byState = new Map<string, typeof locations>();
  for (const loc of locations) {
    const list = byState.get(loc.state) ?? [];
    list.push(loc);
    byState.set(loc.state, list);
  }
  const states = [...byState.keys()].sort((a, b) => a.localeCompare(b));

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Cities & Districts We Serve in India",
    description:
      "Directory of every city and district in India where Mayank Digital Labs provides SEO, web development, and digital marketing services.",
    url: `${siteConfig.domain}/locations`,
    about: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.domain,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <PageBanner
        image="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Map of India - cities and districts served by Mayank Digital Labs"
        label="LOCATIONS"
        heading={
          <>
            Cities &amp; Districts<br />
            We <span style={{ color: "#d4820a" }}>Serve in India</span>
          </>
        }
        subtitle={`We provide SEO, web development, and digital marketing services in ${locations.length}+ cities and districts across every state and union territory in India.`}
        right={<BannerStatsRight stats={[
          { label: "Cities & Districts", value: `${locations.length}+` },
          { label: "States & UTs", value: "36" },
          { label: "Services per City", value: "9" },
        ]} />}
      />

      <div className="bg-slate-50 py-16">
        <Container>
          <SectionHeading
            eyebrow="Nationwide Coverage"
            title="Find Your City"
            description="Every city and district below has dedicated pages for SEO, web development, Google Ads, Meta Ads, social media, automation, graphic design, and AI reels."
          />

          <div className="space-y-12">
            {states.map((state) => {
              const cities = byState.get(state)!.slice().sort((a, b) => a.city.localeCompare(b.city));
              return (
                <section key={state} id={state.toLowerCase().replace(/\s+/g, "-")}>
                  <h2 className="font-heading text-xl font-bold text-ink-900 mb-4 border-b border-slate-200 pb-2">
                    {state} <span className="text-sm font-normal text-slate-600">({cities.length})</span>
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {cities.map((loc) => {
                      const slug = DEDICATED_ROUTES[loc.citySlug] ?? representativeSlugFor(loc.citySlug);
                      if (!slug) return null;
                      return (
                        <Link
                          key={loc.citySlug}
                          href={`/${slug}`}
                          className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                        >
                          {loc.city}
                        </Link>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </Container>
      </div>
    </>
  );
}

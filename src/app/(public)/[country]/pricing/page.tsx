import type { Metadata } from "next";
import { PricingClient } from "@/components/pricing/pricing-client";
import { allPricingConfig, pricingServiceConfigs } from "@/lib/pricing-pages";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const path = `/${country}/pricing`;
  const title = metaTitleWithBrand("All Services Pricing");
  const description =
    "Explore transparent entry pricing and custom quote options for website, SEO, social media, ads, email, design, photography, and AI automation services.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function PricingPage({ params }: { params: Promise<{ country: string }> }) {
  const { country: countryCode } = await params;

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold text-slate-900">{allPricingConfig.title}</h1>
      <p className="mt-2 text-sm text-slate-600">{allPricingConfig.subtitle}</p>
      <div className="mt-8">
        <PricingClient countryCode={countryCode} config={allPricingConfig} />
      </div>
      <div className="mt-10 rounded-2xl bg-white/80 p-6 text-sm leading-7 text-slate-700 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">Browse Service Pricing Pages</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pricingServiceConfigs.map((config) => (
            <a
              key={config.slug}
              href={`/${countryCode}/pricing/${config.slug}`}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              {config.title}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}


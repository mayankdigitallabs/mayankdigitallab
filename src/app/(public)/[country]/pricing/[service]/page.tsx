import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PricingClient } from "@/components/pricing/pricing-client";
import { getPricingConfigBySlug } from "@/lib/pricing-pages";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; service: string }>;
}): Promise<Metadata> {
  const { country, service } = await params;
  const config = getPricingConfigBySlug(service);

  if (!config) {
    return {};
  }

  const path = `/${country}/pricing/${service}`;
  const title = metaTitleWithBrand(config.title);
  const description = `${config.subtitle} Entry tier starts at ${config.entryStartingPrice}, with flexible custom pricing options for growth and scale.`;

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function PricingServicePage({
  params,
}: {
  params: Promise<{ country: string; service: string }>;
}) {
  const { country: countryCode, service } = await params;
  const config = getPricingConfigBySlug(service);

  if (!config) {
    notFound();
  }

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold text-slate-900">{config.title}</h1>
      <p className="mt-2 text-sm text-slate-600">{config.subtitle}</p>
      <div className="mt-8">
        <PricingClient countryCode={countryCode} config={config} />
      </div>
    </section>
  );
}


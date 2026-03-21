import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const path = `/${country}/services/seo-services-gurugram`;
  const title = metaTitleWithBrand("SEO Services in Gurugram for Local Business");
  const description =
    "Get result-driven SEO services in Gurugram including technical SEO, on-page optimization, local SEO, and content strategy to grow rankings and inbound leads.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function SeoServicesGurugramPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold">SEO Services in Gurugram</h1>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        Ranking on Google requires more than adding keywords to pages. Search engines evaluate technical health, page
        quality, topical relevance, and user engagement signals together. Our SEO services in Gurugram are designed to
        build strength across all of these areas. We begin with a detailed audit that maps technical issues, indexation
        gaps, weak service pages, and missing local intent coverage. Then we build a monthly roadmap focused on the
        highest-impact opportunities.
      </p>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        The process includes technical SEO cleanup, on-page optimization, internal linking improvements, schema support,
        and local relevance signals for Gurugram-focused searches. We also improve title tags, meta descriptions,
        heading structure, and page copy to increase both rankings and click-through rates. For businesses in competitive
        categories, we prioritize high-intent keywords first, so growth starts where conversion probability is highest.
      </p>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        Reporting is transparent and tied to business outcomes. You can track visibility changes, keyword movement,
        traffic quality, and lead trends without guesswork. This disciplined approach helps avoid random SEO tasks and
        keeps your investment aligned to measurable growth.
      </p>

      <div className="mt-8 rounded-2xl bg-white/80 p-6 shadow-xl">
        <h2 className="text-2xl font-semibold">SEO Scope</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          <li>- Technical SEO audit and issue resolution</li>
          <li>- Service page optimization and content expansion</li>
          <li>- Local SEO for Gurugram visibility</li>
          <li>- Search Console and analytics-driven reporting</li>
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href={`/${country}/contact`}>Book SEO Strategy Call</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={`/${country}/services/digital-marketing-agency-gurugram`}>See Full Digital Marketing</Link>
        </Button>
      </div>
    </section>
  );
}

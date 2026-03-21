import Link from "next/link";
import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const path = `/${country}/services`;
  const title = metaTitleWithBrand(`Gurugram Digital Services and SEO Expertise`);
  const description =
    "Explore website design, SEO, and digital marketing services in Gurugram with clear process, timelines, and growth-focused execution for local businesses.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

const pages = [
  {
    slug: "website-designer-gurugram",
    title: "Website Designer in Gurugram",
    summary: "Fast, conversion-ready business websites built for trust and lead generation.",
  },
  {
    slug: "seo-services-gurugram",
    title: "SEO Services in Gurugram",
    summary: "Technical SEO, on-page optimization, and local ranking growth with measurable KPIs.",
  },
  {
    slug: "digital-marketing-agency-gurugram",
    title: "Digital Marketing Agency in Gurugram",
    summary: "Integrated SEO, content, and conversion strategy to scale consistent inbound leads.",
  },
];

export default async function ServicesPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold">Digital Marketing Services in Gurugram</h1>
      <p className="mt-2 text-sm text-slate-600">
        Choose a focused service page based on your goal: better website quality, stronger rankings, or full-funnel growth.
      </p>
      <div className="mt-6 rounded-2xl bg-white/80 p-6 text-sm leading-7 text-slate-700 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">How to Choose the Right Service First</h2>
        <p className="mt-3">
          Most businesses lose momentum because they try to fix everything at once. A smarter approach is to choose the
          highest-impact bottleneck first. If your website looks outdated or unclear, start with a redesign focused on
          trust and conversion. If your site looks fine but traffic is weak, SEO services should be the first priority.
          If both visibility and conversions need work together, a complete digital marketing strategy is usually the
          fastest way to improve results.
        </p>
        <p className="mt-3">
          These pages are built around commercial search intent for Gurugram so potential clients can find relevant
          information quickly. Each page explains scope, outcomes, and next steps in practical terms. This helps you
          compare options confidently and invest in the service that will create measurable lead growth in your current
          stage of business.
        </p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pages.map((item) => (
          <Card key={item.slug} className="card-shadow">
            <CardContent className="space-y-3 p-6">
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="text-sm text-slate-600">{item.summary}</p>
              <Link className="text-sm font-semibold text-slate-900" href={`/${country}/services/${item.slug}`}>
                Explore {" >"}
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

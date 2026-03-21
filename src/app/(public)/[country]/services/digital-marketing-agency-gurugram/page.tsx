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
  const path = `/${country}/services/digital-marketing-agency-gurugram`;
  const title = metaTitleWithBrand("Digital Marketing Agency in Gurugram SEO");
  const description =
    "Work with a digital marketing agency in Gurugram for integrated website, SEO, and conversion strategy designed to improve visibility and generate steady leads.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function DigitalMarketingAgencyGurugramPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold">Digital Marketing Agency in Gurugram</h1>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        Businesses usually struggle with fragmented marketing. One team handles design, another handles ads, and SEO is
        treated as an afterthought. The result is inconsistent messaging, weak conversion flow, and unstable lead
        quality. As a digital marketing agency in Gurugram, mayankdigitallab solves this by integrating website
        structure, SEO strategy, and on-page conversion systems into one coordinated growth plan.
      </p>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        We start by understanding your customer journey from search to inquiry. Then we align service pages, local SEO
        signals, and trust-building elements so users find the right information faster and take action confidently.
        This includes conversion-focused copy, stronger call-to-action placement, performance improvements, and
        analytics setup for better decision making. Instead of short-term hacks, we build compounding digital assets
        that continue generating value.
      </p>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        For growth-stage businesses, we prioritize channels and tasks that can produce early traction while preserving a
        long-term SEO foundation. For established brands, we focus on scaling authority, improving funnel efficiency, and
        expanding market share in competitive search spaces. Every recommendation is tied to practical execution and
        measurable business impact.
      </p>

      <div className="mt-8 rounded-2xl bg-white/80 p-6 shadow-xl">
        <h2 className="text-2xl font-semibold">Integrated Growth Services</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          <li>- Website redesign and landing page optimization</li>
          <li>- SEO strategy and technical implementation</li>
          <li>- Content planning for high-intent search journeys</li>
          <li>- Conversion tracking and ongoing performance tuning</li>
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href={`/${country}/contact`}>Discuss Your Growth Plan</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={`/${country}/services`}>View All Gurugram Services</Link>
        </Button>
      </div>
    </section>
  );
}

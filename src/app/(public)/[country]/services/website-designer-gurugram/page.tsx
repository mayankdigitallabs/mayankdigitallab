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
  const path = `/${country}/services/website-designer-gurugram`;
  const title = metaTitleWithBrand("Website Designer in Gurugram for Lead Growth");
  const description =
    "Need a website designer in Gurugram? Get SEO-ready, fast, mobile-first business websites built to improve trust, user experience, and qualified leads.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function WebsiteDesignerGurugramPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;

  return (
    <section className="section-shell pt-14">
      <h1 className="text-4xl font-semibold">Website Designer in Gurugram</h1>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        A business website should do more than look good. It should explain your offer clearly, build trust quickly,
        and guide visitors toward taking action. As a website designer in Gurugram, mayankdigitallab focuses on creating
        service websites that rank better, load faster, and convert more visitors into real inquiries. Every project
        starts with business intent: who your ideal customer is, what they search for, and what proof they need before
        they contact you.
      </p>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        We design structure first, then visuals. This means your website gets clear navigation, strong service pages,
        and localized trust signals such as location references, business credentials, and conversion-focused calls to
        action. The layout is mobile-first because most local visitors come from phones. We also optimize page speed,
        image delivery, and content hierarchy so your site performs well for both users and search engines.
      </p>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        If your current site has high traffic but low conversions, we audit bottlenecks in copy clarity, page flow, and
        form friction. If it has low traffic, we align the design with SEO foundations from day one. The goal is a
        website that supports long-term growth instead of requiring constant redesign.
      </p>

      <div className="mt-8 rounded-2xl bg-white/80 p-6 shadow-xl">
        <h2 className="text-2xl font-semibold">What You Get</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          <li>- Conversion-ready homepage and service pages</li>
          <li>- Mobile-responsive design with performance optimization</li>
          <li>- SEO-friendly page architecture and internal linking</li>
          <li>- Lead form strategy and CTA placement</li>
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href={`/${country}/contact`}>Book Website Consultation</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={`/${country}/services/seo-services-gurugram`}>See SEO Services</Link>
        </Button>
      </div>
    </section>
  );
}

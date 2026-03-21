import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CTA } from "@/components/cta";
import { Testimonials } from "@/components/testimonials";
import { FAQ } from "@/components/faq";
import { getPrograms, getTutors, getBlogPosts, getPricingPlans, getCountryByCode } from "@/lib/data";
import { formatPlanPriceLabel } from "@/lib/pricing-format";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const path = `/${country}`;
  const title = metaTitleWithBrand("Digital Marketing Agency in Gurugram");
  const description =
    "Explore SEO-focused web design, growth marketing support, and conversion-ready service pages tailored for your market. Built for speed, trust, and leads.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: {
      canonical: absoluteUrl(path),
    },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function CountryHome({ params }: { params: Promise<{ country: string }> }) {
  const { country: countryCode } = await params;
  const [programs, tutors, blogPosts, pricing, country] = await Promise.all([
    getPrograms(countryCode),
    getTutors(countryCode),
    getBlogPosts(countryCode),
    getPricingPlans(countryCode),
    getCountryByCode(countryCode),
  ]);
  const currencyCode = country?.currency ?? "USD";

  return (
    <>
      <section className="section-shell pt-16 animate-fade-up">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
              SEO-driven websites + lead growth
            </p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-900 md:text-5xl">
              Digital Marketing Agency in Gurugram for Business Growth
            </h1>
            <p className="mt-4 text-base text-slate-600">
              mayankdigitallab combines website design, technical SEO, and conversion optimization to help
              local businesses attract better traffic and turn visitors into qualified leads.
            </p>
            <p className="mt-2 text-sm font-medium text-slate-700">We serve Gurugram, Haryana.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={`/${countryCode}/contact`}>Get a Free Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={`/${countryCode}/programs`}>See Programs</Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-4 rounded-2xl bg-white/80 p-4 shadow-xl md:grid-cols-3">
              <div>
                <p className="text-xl font-semibold">{tutors.length}+ specialists</p>
                <p className="text-xs text-slate-500">SEO, design, and growth execution</p>
              </div>
              <div>
                <p className="text-xl font-semibold">Higher lead quality</p>
                <p className="text-xs text-slate-500">From intent-focused pages and UX</p>
              </div>
              <div>
                <p className="text-xl font-semibold">Execution transparency</p>
                <p className="text-xs text-slate-500">Weekly updates and clear priorities</p>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="glass rounded-3xl p-6">
              <Image
                src="/hero-portal.svg"
                alt="Digital marketing agency Gurugram strategy dashboard by mayankdigitallab"
                width={640}
                height={480}
                priority
                sizes="(max-width: 768px) 100vw, 640px"
                className="w-full"
              />
            </div>
            <div className="glass rounded-3xl p-8">
              <h3 className="text-2xl font-semibold">Your dynamic learning plan</h3>
              <p className="mt-3 text-sm text-slate-600">
                Tell us your growth goals and we&apos;ll build an implementation plan around SEO, landing pages, and conversion improvements.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-slate-600">
                <li>- Technical SEO and crawl health fixes</li>
                <li>- Intent-focused page content and structure</li>
                <li>- Weekly performance reporting</li>
              </ul>
              <Button asChild className="mt-6 w-full">
                <Link href={`/${countryCode}/contact`}>Start Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell mt-16 animate-fade-up">
        <div className="grid gap-6 md:grid-cols-3">
          {programs.slice(0, 3).map((program) => (
            <Card key={program.id} className="card-shadow">
              <CardContent className="space-y-3 p-6">
                <p className="text-sm font-semibold text-blue-600">Program</p>
                <h3 className="text-xl font-semibold">{program.title}</h3>
                <p className="text-sm text-slate-600">{program.summary}</p>
                <Link className="text-sm font-semibold text-slate-900" href={`/${countryCode}/programs/${program.slug}`}>
                  Explore {" >"}
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section-shell mt-16 animate-fade-up">
        <div className="rounded-3xl bg-white/80 p-8 shadow-xl">
          <p className="text-sm font-semibold text-blue-600">Gurugram service pages</p>
          <h2 className="mt-2 text-3xl font-semibold">High-intent local pages built to rank</h2>
          <p className="mt-3 text-sm text-slate-600">
            Explore location-focused landing pages designed for commercial search intent and better lead conversion.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Link
              href={`/${countryCode}/services/website-designer-gurugram`}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-900"
            >
              Website Designer in Gurugram {" >"}
            </Link>
            <Link
              href={`/${countryCode}/services/seo-services-gurugram`}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-900"
            >
              SEO Services in Gurugram {" >"}
            </Link>
            <Link
              href={`/${countryCode}/services/digital-marketing-agency-gurugram`}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-900"
            >
              Digital Marketing Agency in Gurugram {" >"}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-shell mt-16 animate-fade-up">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <Card className="card-shadow">
            <CardContent className="space-y-4 p-6">
              <p className="text-sm font-semibold text-blue-600">Pricing snapshot</p>
              <h3 className="text-2xl font-semibold">Plans that flex with goals</h3>
              <p className="text-sm text-slate-600">
                Choose a plan that fits your schedule, then adjust any time as goals evolve.
              </p>
              <div className="space-y-2">
                {pricing.slice(0, 2).map((plan) => (
                  <div key={plan.id} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                    <span className="text-sm font-semibold">{plan.name}</span>
                    <span className="text-sm text-slate-600">{formatPlanPriceLabel(plan.price_label, currencyCode)}</span>
                  </div>
                ))}
              </div>
              <Button asChild variant="outline">
                <Link href={`/${countryCode}/pricing`}>See full pricing</Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="card-shadow">
            <CardContent className="space-y-4 p-6">
              <p className="text-sm font-semibold text-blue-600">From the blog</p>
              <h3 className="text-2xl font-semibold">SEO playbooks and growth insights</h3>
              <div className="space-y-3">
                {blogPosts.slice(0, 3).map((post) => (
                  <Link key={post.id} href={`/${countryCode}/blog/${post.slug}`} className="block rounded-xl bg-slate-50 px-4 py-3">
                    <p className="text-sm font-semibold">{post.title}</p>
                    <p className="text-xs text-slate-600">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="section-shell mt-16 animate-fade-up">
        <div className="rounded-3xl bg-white/80 p-8 shadow-xl">
          <h2 className="text-3xl font-semibold">Before/After Metrics We Track</h2>
          <p className="mt-3 text-sm text-slate-600">
            We benchmark performance before implementation and compare every 2 weeks to improve pages with high impressions
            but low CTR and pages ranking in positions 5-20.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-4">
              <h3 className="text-lg font-semibold">Organic CTR</h3>
              <p className="mt-1 text-sm text-slate-600">Title/meta tests for pages getting impressions but fewer clicks.</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <h3 className="text-lg font-semibold">Keyword Positions</h3>
              <p className="mt-1 text-sm text-slate-600">Push near-page-one terms from positions 5-20 with focused updates.</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <h3 className="text-lg font-semibold">Lead Conversion Rate</h3>
              <p className="mt-1 text-sm text-slate-600">Track forms/calls/WhatsApp outcomes after UX and CTA improvements.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell mt-16 animate-fade-up">
        <div className="rounded-3xl bg-white/80 p-8 shadow-xl">
          <h2 className="text-3xl font-semibold">Visit Our Gurugram Location</h2>
          <p className="mt-3 text-sm text-slate-600">
            mayankdigitallab operates from Sector 39, Choti Mata Chowk, Kanahi More, Gurugram, Haryana - 122022 and serves businesses across Gurugram and Delhi NCR.
          </p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
            <iframe
              title="mayankdigitallab Sector 39 Gurugram location on Google Maps"
              src="https://www.google.com/maps?output=embed&q=mayankdigitallab%2C%20Sector%2039%2C%20Choti%20Mata%20Chowk%2C%20Kanahi%20More%2C%20Gurugram%2C%20Haryana%20122022"
              width="100%"
              height="360"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Testimonials />
      <FAQ />

      <CTA
        countryCode={countryCode}
        title="Ready to scale your online lead generation"
        description="Share your goals and we&apos;ll map a practical roadmap for SEO, content, and conversion growth."
        buttonLabel="Book Strategy Call"
      />
    </>
  );
}

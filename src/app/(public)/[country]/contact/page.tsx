import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Clock3, Globe, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { getStages, getGradeBuckets, getSubjects } from "@/lib/data";
import { absoluteUrl, defaultRobots, metaTitleWithBrand, openGraphForPath } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const path = `/${country}/contact`;
  const title = metaTitleWithBrand(`Contact Digital Marketing Team in ${country.toUpperCase()}`);
  const description =
    "Connect with mayankdigitallab for website design, SEO, and digital growth support. Share your goals and get a practical action plan within 24 hours.";

  return {
    title,
    description,
    robots: defaultRobots,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: openGraphForPath(path, title, description),
  };
}

export default async function ContactPage({ params }: { params: Promise<{ country: string }> }) {
  const { country: countryCode } = await params;
  const path = `/${countryCode}/contact`;
  const [stages, buckets, subjects] = await Promise.all([
    getStages(countryCode),
    getGradeBuckets(countryCode),
    getSubjects(countryCode),
  ]);

  return (
    <section className="section-shell pt-14">
      <Script
        id="contact-local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "mayankdigitallab",
            url: "https://mayank-digital-labs.vercel.app",
            image: absoluteUrl("/logo.svg"),
            telephone: "+91-8882663340",
            email: "mayankdigitallab@gmail.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Sector 39, Choti Mata Chowk, Kanahi Morw",
              addressLocality: "Gurugram",
              addressRegion: "Haryana",
              postalCode: "122022",
              addressCountry: "IN",
            },
            areaServed: ["Gurugram", "Delhi NCR"],
            openingHours: "Mo-Sa 10:00-19:00",
            sameAs: ["https://maps.app.goo.gl/etzmm9UxZTFd5pRM6"],
            mainEntityOfPage: absoluteUrl(path),
          }),
        }}
      />
      <h1 className="text-4xl font-semibold">Contact Us</h1>
      <p className="mt-2 text-sm text-slate-600">
        Share your requirement and we&apos;ll respond within 24 hours.
      </p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="glass rounded-3xl p-6">
          <LeadForm
            countryCode={countryCode}
            stageOptions={stages.map((stage) => ({
              value: stage.stage_key,
              label: stage.title,
            }))}
            gradeOptions={buckets.map((bucket) => ({
              value: bucket.label,
              label: bucket.label,
            }))}
            subjectOptions={subjects.map((subject) => ({
              value: subject.title,
              label: subject.title,
            }))}
          />
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl bg-white/80 p-6 shadow-xl">
            <h2 className="text-lg font-semibold">Find mayankdigitallab in Gurugram</h2>
            <p className="mt-2 text-sm text-slate-600">
              Exact local office pin for digital marketing agency Gurugram and SEO services.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <iframe
                title="mayankdigitallab office location map at Sector 39 Gurugram"
                src="https://www.google.com/maps?q=28.442969,77.050862&z=16&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                className="h-[250px] w-full md:h-[400px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-5 space-y-3 text-sm text-slate-700">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-blue-600" />
                <span>mayankdigitallab - Gurugram Office</span>
              </p>
              <p className="flex items-start gap-2">
                <Navigation className="mt-0.5 h-4 w-4 text-blue-600" />
                <span>Sector 39, Choti Mata Chowk, Kanahi Morw, Gurugram, Haryana 122022</span>
              </p>
              <p className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 text-blue-600" />
                <a href="tel:+918882663340" className="hover:text-slate-900">
                  8882663340
                </a>
              </p>
              <p className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 text-blue-600" />
                <a href="mailto:mayankdigitallab@gmail.com" className="hover:text-slate-900">
                  mayankdigitallab@gmail.com
                </a>
              </p>
              <p className="flex items-start gap-2">
                <Globe className="mt-0.5 h-4 w-4 text-blue-600" />
                <Link href="https://mayank-digital-labs.vercel.app" className="hover:text-slate-900">
                  https://mayank-digital-labs.vercel.app
                </Link>
              </p>
              <p className="flex items-start gap-2">
                <Clock3 className="mt-0.5 h-4 w-4 text-blue-600" />
                <span>Working Hours: Monday to Saturday, 10:00 AM - 7:00 PM</span>
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://maps.app.goo.gl/etzmm9UxZTFd5pRM6"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Get Directions
              </a>
              <a
                href="tel:+918882663340"
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50 md:hidden"
              >
                Click to Call
              </a>
            </div>
          </div>
          <div className="rounded-3xl bg-white/80 p-6 shadow-xl">
            <h3 className="text-lg font-semibold">What happens next?</h3>
            <ul className="mt-2 space-y-2 text-sm text-slate-600">
              <li>- We review your goals and stage.</li>
              <li>- We match a tutor within 24 hours.</li>
              <li>- You receive a personalised plan.</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-12 rounded-2xl bg-white/80 p-6 text-sm leading-7 text-slate-700 shadow-xl">
        <h2 className="text-2xl font-semibold text-slate-900">Why Businesses Contact mayankdigitallab</h2>
        <p className="mt-3">
          Most businesses reach out when they are investing in marketing but not getting predictable leads. Our first
          step is to audit your website structure, page intent, and existing search visibility to identify where growth
          is being blocked. We then prioritize a focused plan that improves crawlability, page quality, and conversion
          flow so your site can perform as a lead-generation asset instead of a static brochure.
        </p>
        <p className="mt-3">
          You can contact us for website redesign, local SEO setup, technical cleanup, or end-to-end digital growth
          planning. We keep recommendations practical, aligned to your budget, and easy to implement in phases. This
          helps you get measurable progress quickly while building a stronger long-term foundation for organic search
          performance.
        </p>
      </div>
    </section>
  );
}

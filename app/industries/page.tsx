import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageBanner, BannerContactRight } from "@/components/ui/PageBanner";
import { industries } from "@/data/industries";
import { defaultOgImage, siteConfig } from "@/data/site";

const description =
  "Digital marketing by industry for doctors, lawyers, real estate, restaurants, gyms, coaching institutes, shops, startups, and manufacturers across India.";

export const metadata: Metadata = {
  title: "Digital Marketing by Industry 2026",
  description,
  alternates: {
    canonical: "/industries"
  },
  openGraph: {
    images: [defaultOgImage],
    title: "Digital Marketing by Industry in India (2026)",
    description,
    url: `${siteConfig.domain}/industries`,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US"
  }
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Digital marketing services by industry",
  itemListElement: industries.map((industry, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: `Digital Marketing for ${industry.name}`,
    url: `${siteConfig.domain}/${industry.slug}`
  }))
};

export default function IndustriesPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />

      <PageBanner
        image="https://images.pexels.com/photos/1145434/pexels-photo-1145434.jpeg?auto=compress&cs=tinysrgb&w=1400"
        imageAlt="Worker cutting metal with sparks flying, digital marketing for every industry"
        label="INDUSTRIES WE SERVE"
        heading={<>Marketing<br /><span style={{ color: "#d4820a" }}>built for</span><br />your business.</>}
        subtitle="A clinic, a law chamber, and a factory find customers in very different ways. Pick your industry to see the channels, pricing, and plan that fit it."
        right={<BannerContactRight />}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Choose Your Industry"
            title="Digital marketing plans by profession"
            description="Every page covers the problems we see most in that industry, what we do about them, transparent pricing, and answers to common questions."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/${industry.slug}`}
                className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">{industry.label}</p>
                <h2 className="mt-3 flex items-center justify-between gap-3 text-xl font-semibold text-ink-900">
                  {industry.cardTitle}
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand-600 transition group-hover:translate-x-0.5" />
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{industry.cardDescription}</p>
              </Link>
            ))}
          </div>
          <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-700">
            <h2 className="text-lg font-semibold text-ink-900">Do not see your industry?</h2>
            <p className="mt-2 text-sm leading-relaxed sm:text-base">
              We also work with CA firms, interior designers, hotels, travel agencies, salons, NGOs, and many more.{" "}
              <Link href="/contact#lead-form" className="font-semibold text-brand-700 underline">
                Tell us about your business
              </Link>{" "}
              and we will share a plan that fits.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}

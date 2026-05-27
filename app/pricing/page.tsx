import type { Metadata } from "next";
import { Suspense } from "react";
import { PageBanner, BannerContactRight, BannerStatsRight } from "@/components/ui/PageBanner";
import { pricingSections } from "@/data/pricing";
import { PricingClient } from "./PricingClient";

export const metadata: Metadata = {
  title: "Pricing: Websites, SEO, Ads & AI",
  description:
    "Transparent pricing for websites, SEO, Google Ads, Meta Ads, social media & AI automation. Clear deliverables, fixed scope, no hidden fees.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/pricing",
  },
  openGraph: {
    title: "Pricing | Mayank Digital Labs",
    description:
      "Transparent pricing for all digital marketing services. Website, SEO, Ads, AI automation and more.",
    url: "https://www.mayankdigitallabs.in/pricing",
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US",
  },
};

export default function PricingPage() {
  return (
    <>
      <PageBanner
        image="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=80"
        imageAlt="Digital marketing pricing plans - transparent and fixed scope"
        label="PRICING"
        heading={
          <>
            Transparent pricing.<br />
            <span style={{ color: "#d4820a" }}>No hidden fees.</span>
          </>
        }
        subtitle="Fixed-scope packages for SEO, Google Ads, social media, website development, and AI automation. Clear deliverables, no lock-ins, monthly reports included."
        right={
          <BannerStatsRight stats={[
            { value: "Fixed", label: "Scope - No Surprises" },
            { value: "0", label: "Hidden Fees" },
            { value: "Monthly", label: "Performance Reports" },
            { value: "No", label: "Long-term Lock-in" },
          ]} />
        }
      />

      <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
        <PricingClient sections={pricingSections} />
      </Suspense>

      <section className="bg-mist-100 py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-semibold text-ink-900 sm:text-3xl">
            How our pricing works
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            All prices are fixed and agreed upfront. You know exactly what is included before you
            sign. There are no surprise invoices, no retainer extensions without your approval, and
            no percentage-of-ad-spend markups hidden in the fine print. GST is charged extra at
            18% on all plans.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            SEO packages are billed monthly and can be paused or cancelled with 30 days notice.
            Website development projects are billed in two instalments: 50% to start and 50% on
            delivery. Google Ads management fees are separate from your ad spend budget, which goes
            directly to Google.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Every engagement starts with a free 30-minute strategy call where we assess your goals,
            current traffic, and competitive landscape before recommending a plan. Custom packages
            are available for businesses with specific requirements outside the listed tiers.
          </p>

          <h2 className="mt-10 font-heading text-xl font-semibold text-ink-900">
            Frequently asked pricing questions
          </h2>
          <div className="mt-4 space-y-5">
            {[
              ["Do the prices include GST?", "No. All listed prices are exclusive of GST. 18% GST is added at invoice."],
              ["Can I switch plans mid-month?", "Yes. You can upgrade at any time. The difference is prorated. Downgrades take effect from the next billing cycle."],
              ["Is there a minimum contract period?", "SEO and social media plans have no minimum contract. Website projects are one-time payments."],
              ["Do you offer discounts for annual payment?", "Yes — pay 10 months upfront and get 2 months free on SEO and social media plans."],
              ["What payment methods do you accept?", "UPI, bank transfer, Razorpay (cards, net banking, wallets). GST invoice provided on every payment."],
            ].map(([q, a]) => (
              <div key={q}>
                <p className="font-semibold text-ink-900 text-sm sm:text-base">{q}</p>
                <p className="mt-1 text-sm text-slate-600">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

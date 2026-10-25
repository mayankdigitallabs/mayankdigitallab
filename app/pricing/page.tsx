import type { Metadata } from "next";
import { Suspense } from "react";
import { PageBanner, BannerContactRight, BannerStatsRight } from "@/components/ui/PageBanner";
import { pricingSections } from "@/data/pricing";
import { PricingClient } from "./PricingClient";
import { defaultOgImage } from "@/data/site";

export const metadata: Metadata = {
  title: "Pricing: Websites, SEO, Ads & AI",
  description:
    "Transparent pricing for websites, SEO, Google Ads, Meta Ads, social media & AI automation. Clear deliverables, fixed scope, no hidden fees.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/pricing",
  },
  openGraph: {
    images: [defaultOgImage],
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

      {/* ── HOW PRICING WORKS ── */}
      <section className="bg-[#060d1f] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-3.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: "#d4820a" }}>
              How It Works
            </span>
            <div className="h-px w-11" style={{ background: "#d4820a" }} />
          </div>
          <h2 className="mb-12 font-heading text-4xl font-bold text-white sm:text-5xl">
            Pricing that&apos;s <span style={{ color: "#d4820a" }}>clear from day one</span>
          </h2>

          {/* 3 info cards */}
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                num: "01",
                title: "Fixed scope upfront",
                body: "All prices are agreed before you sign. No surprise invoices, no retainer extensions without approval, no ad-spend percentage markups. GST is charged extra at 18% on all plans.",
              },
              {
                num: "02",
                title: "Flexible billing terms",
                body: "SEO plans are billed monthly and can be paused or cancelled with 30 days notice. Website projects are split 50/50. Google Ads management fees are separate from your ad budget.",
              },
              {
                num: "03",
                title: "Starts with a free call",
                body: "Every engagement begins with a free 30-minute strategy call. We assess your goals, traffic, and competitors before recommending a plan. Custom packages available on request.",
              },
            ].map(({ num, title, body }) => (
              <div
                key={num}
                className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#0d1633] to-[#090e1e] p-7"
              >
                <span className="mb-4 block font-heading text-5xl font-bold text-white/[0.06]">{num}</span>
                <h3 className="mb-3 font-heading text-lg font-bold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING FAQ ── */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-3.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: "#d4820a" }}>
              Pricing FAQ
            </span>
            <div className="h-px w-11" style={{ background: "#d4820a" }} />
          </div>
          <h2 className="mb-10 font-heading text-4xl font-bold text-ink-900 sm:text-5xl">
            Common questions <span style={{ color: "#d4820a" }}>answered</span>
          </h2>

          <div className="space-y-4">
            {[
              ["Do the prices include GST?", "No. All listed prices are exclusive of GST. 18% GST is added at invoice."],
              ["Can I switch plans mid-month?", "Yes. You can upgrade at any time. The difference is prorated. Downgrades take effect from the next billing cycle."],
              ["Is there a minimum contract period?", "SEO and social media plans have no minimum contract. Website projects are one-time payments."],
              ["Do you offer discounts for annual payment?", "Yes, pay 10 months upfront and get 2 months free on SEO and social media plans."],
              ["What payment methods do you accept?", "UPI, bank transfer, Razorpay (cards, net banking, wallets). GST invoice provided on every payment."],
            ].map(([q, a]) => (
              <div
                key={q}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5"
              >
                <p className="font-heading text-base font-bold text-ink-900 sm:text-lg">{q}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

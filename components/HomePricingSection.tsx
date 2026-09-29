"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PricingCard } from "@/components/PricingCard";
import { Container } from "@/components/ui/Container";
import { pricingSections } from "@/data/pricing";

export function HomePricingSection() {
  const [activeId, setActiveId] = useState(pricingSections[0]?.id ?? "");
  const active = pricingSections.find((s) => s.id === activeId) ?? pricingSections[0];

  return (
    <section>
      {/* Dark header + tabs */}
      <div className="relative overflow-hidden bg-gradient-to-b from-ink-900 via-[#0d1633] to-[#0a122a] pb-0 pt-16">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <Container className="relative">
          <div className="mb-4 flex items-center gap-3.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: "#d4820a" }}>
              Transparent Pricing
            </span>
            <div className="h-px w-11" style={{ background: "#d4820a" }} />
          </div>
          <h2 className="font-heading text-5xl font-bold leading-tight text-white sm:text-6xl">
            Pricing <span style={{ color: "#d4820a" }}>Plans</span>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400">
            Clear scope, no hidden fees, no lock-ins. Pick the category that matches your growth stage.
          </p>

          <div className="mt-10 flex flex-wrap gap-2 pb-px">
            {pricingSections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveId(section.id)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  section.id === active.id
                    ? "border-brand-400 bg-brand-600 text-white"
                    : "border-slate-700 bg-slate-800/60 text-slate-300 hover:border-brand-500 hover:text-white"
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </Container>

        <div className="mt-10 h-8 w-full bg-gradient-to-b from-[#0a122a] to-slate-50" />
      </div>

      {/* Cards - price hidden, "See Plan" links to pricing page */}
      <div className="bg-slate-50 pb-20 pt-4">
        <Container>
          <div className="mb-8 text-center">
            <h3 className="font-heading text-2xl font-bold text-slate-900">{active.label}</h3>
            <p className="mt-2 text-sm text-slate-500">{active.description}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {active.plans.map((plan) => (
              <PricingCard
                key={plan.name}
                plan={plan}
                href={`/pricing?category=${active.id}`}
                hidePricing
              />
            ))}
          </div>

          {active.note && (
            <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-slate-600">
              {active.note}
            </p>
          )}

          <div className="mt-10 text-center">
            <Link
              href={`/pricing?category=${active.id}`}
              className="group inline-flex items-center gap-2 rounded-full border border-brand-300 bg-white px-7 py-3 text-sm font-semibold text-brand-700 shadow-sm transition hover:border-brand-600 hover:bg-brand-600 hover:text-white"
            >
              See full pricing &amp; inclusions
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Container>
      </div>
    </section>
  );
}

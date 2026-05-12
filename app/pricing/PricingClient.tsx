"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { PricingCard } from "@/components/PricingCard";
import { Container } from "@/components/ui/Container";
import { type PricingSection } from "@/lib/types";

export function PricingClient({ sections }: { sections: PricingSection[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeId = searchParams.get("category") ?? sections[0]?.id;
  const active = sections.find((s) => s.id === activeId) ?? sections[0];

  function setCategory(id: string) {
    router.push(`/pricing?category=${id}`, { scroll: false });
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-ink-900 via-[#0d1633] to-[#0a122a] pb-0 pt-20 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <Container className="relative text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-400">
            Transparent Pricing
          </p>
          <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl">
            Pricing Plans
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-400">
            Clear scope, no hidden fees, no lock-ins. Pick the category that matches your growth stage.
          </p>

          {/* Category tabs */}
          <div className="mt-10 flex flex-wrap justify-center gap-2 pb-px">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => setCategory(section.id)}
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

        {/* Wave divider */}
        <div className="mt-10 h-8 w-full bg-gradient-to-b from-[#0a122a] to-slate-50" />
      </section>

      {/* Cards */}
      <section className="bg-slate-50 pb-20 pt-4">
        <Container>
          <div className="mb-8 text-center">
            <h2 className="font-heading text-2xl font-bold text-slate-900">{active.label}</h2>
            <p className="mt-2 text-sm text-slate-500">{active.description}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {active.plans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} href="/contact" />
            ))}
          </div>

          {active.note && (
            <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-slate-400">
              {active.note}
            </p>
          )}
        </Container>
      </section>
    </div>
  );
}

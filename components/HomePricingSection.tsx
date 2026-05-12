import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { pricingSections } from "@/data/pricing";

export function HomePricingSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ink-900 via-[#0d1633] to-ink-900 py-16 sm:py-20">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <Container className="relative text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-400">
          Transparent Pricing
        </p>
        <h2 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
          Pricing Plans
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-400">
          Clear scope, no hidden fees, no lock-ins. Pick a category to see full plan details and inclusions.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {pricingSections.map((section) => (
            <Link
              key={section.id}
              href={`/pricing?category=${section.id}`}
              className="group inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:border-brand-400 hover:bg-brand-600 hover:text-white"
            >
              {section.label}
              <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
            </Link>
          ))}
        </div>

        <p className="mt-10 text-xs text-slate-500">
          Free strategy consultation · No hidden charges · Multi-currency billing (INR &amp; USD)
        </p>
      </Container>
    </section>
  );
}

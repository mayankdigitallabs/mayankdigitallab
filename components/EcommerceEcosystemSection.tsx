import Link from "next/link";
import { ArrowRight, BarChart3, Layers3, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { marketplaces } from "@/data/ecommerce";

const allInOne = [
  { icon: Users, label: "One team", detail: "Listings, ads and account health under one account manager." },
  { icon: Layers3, label: "One dashboard", detail: "Every marketplace tracked in the same view." },
  { icon: BarChart3, label: "One monthly report", detail: "Sales, ad spend and fixes in a single review." }
];

export function MarketplaceCards({ dark = false }: { dark?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
      {marketplaces.map((m) => (
        <Link
          key={m.slug}
          href={`/ecommerce-ecosystem/${m.slug}`}
          className={
            dark
              ? "group flex flex-col justify-between rounded-2xl border border-slate-700 bg-slate-900/60 p-5 transition hover:-translate-y-0.5 hover:border-brand-500"
              : "group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
          }
        >
          <div>
            <p className={`font-heading text-2xl font-bold ${dark ? "text-white" : "text-ink-900"}`}>{m.name}</p>
            <p className={`mt-2 text-xs leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>{m.cardTagline}</p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.1em] text-brand-600">
            View service
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function EcommerceEcosystemSection() {
  return (
    <section id="ecommerce-ecosystem" className="bg-slate-50 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="E-commerce Ecosystem"
          title={
            <>
              We run your brand across <span style={{ color: "#d4820a" }}>every major marketplace.</span>
            </>
          }
          description="Amazon, Flipkart, Myntra, Nike partner programs and Tira, managed by one team. Pick a marketplace to see exactly what we handle."
        />
        <MarketplaceCards />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {allInOne.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-base font-semibold text-ink-900">{item.label}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/ecommerce-ecosystem"
            className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            Explore E-commerce Ecosystem
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

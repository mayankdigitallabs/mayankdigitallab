import { Container } from "@/components/ui/Container";

/**
 * Scale With Confidence
 * Clean dark band: bold headline + 3 big gradient stat numbers.
 * Subtle radial glow backdrop, no experimental graphics.
 */

const stats = [
  { value: "150+", label: "Projects delivered worldwide" },
  { value: "40+",  label: "Happy clients across 12 countries" },
  { value: "4.9★", label: "Average client rating" },
];

export function ScaleWithConfidence() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-[#1a1208] to-ink-900 py-20 text-white sm:py-24">
      {/* Subtle backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-hero-grid opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-20 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />

      <Container className="relative">
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-200">
            Why teams choose us
          </p>
          <h2 className="font-heading text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
            Scale with confidence.{" "}
            <span className="text-slate-400">
              Every lead, campaign, and workflow handled with consistent
              speed and reliability, even during peak growth periods.
            </span>
          </h2>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-3xl border border-slate-700/50 bg-slate-900/40 p-7 backdrop-blur transition hover:border-brand-400/40 hover:bg-slate-900/60"
            >
              <div className="font-heading text-5xl font-bold tracking-tight sm:text-6xl">
                <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-amber-300 bg-clip-text text-transparent">
                  {s.value}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-300 sm:text-base">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

import { Container } from "@/components/ui/Container";

const stats = [
  { value: "150+", label: "Projects delivered worldwide" },
  { value: "40+",  label: "Happy clients across 12 countries" },
  { value: "4.9★", label: "Average client rating" },
];

export function ScaleWithConfidence() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-slate-50 py-20 sm:py-24">

      {/* Soft brand orbs */}
      <div className="pointer-events-none absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-brand-200/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[480px] w-[480px] rounded-full bg-amber-200/25 blur-[120px]" />

      <Container className="relative z-10">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl font-bold leading-[1.18] tracking-tight sm:text-3xl lg:text-4xl">
            <span className="text-ink-900">Scale with confidence.</span>{" "}
            <span className="text-slate-500">
              Handle every lead, campaign, and workflow with consistent
              speed and reliability, even during peak growth periods.
            </span>
          </h2>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {stats.map((s, i) => (
            <div key={s.label}>
              <p
                className={`font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl ${
                  i === 0
                    ? "bg-gradient-to-br from-amber-500 to-orange-500 bg-clip-text text-transparent"
                    : i === 1
                    ? "bg-gradient-to-br from-brand-500 to-violet-500 bg-clip-text text-transparent"
                    : "bg-gradient-to-br from-brand-600 to-cyan-500 bg-clip-text text-transparent"
                }`}
              >
                {s.value}
              </p>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">{s.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

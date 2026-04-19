import { Container } from "@/components/ui/Container";

const stats = [
  { value: "150+", label: "Projects delivered worldwide" },
  { value: "40+",  label: "Happy clients across 12 countries" },
  { value: "4.9★", label: "Average client rating" },
];

export function ScaleWithConfidence() {
  return (
    <section className="relative overflow-hidden bg-[#07050f] py-20 text-white sm:py-24">
      {/* Subtle radial glow — no canvas, no X beams */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(212,130,10,0.10) 0%, transparent 70%)",
        }}
      />
      {/* Faint dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <Container className="relative z-10">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-amber-300">
            Why Mayank Digital Labs
          </p>
          <h2 className="font-heading text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
            Scale with confidence.{" "}
            <span className="text-slate-400">
              Handle every lead, campaign, and workflow with consistent speed
              and reliability, even during peak growth periods.
            </span>
          </h2>
        </div>

        {/* Divider */}
        <div className="mt-12 h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent" />

        {/* Stats */}
        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          {stats.map((s, i) => (
            <div key={s.label} className="flex items-start gap-4">
              <span className="mt-1 h-8 w-1 rounded-full bg-gradient-to-b from-amber-400 to-violet-500" />
              <div>
                <div className="font-heading text-5xl font-bold tracking-tight sm:text-6xl">
                  <span
                    className={
                      i === 0
                        ? "bg-gradient-to-r from-amber-300 to-amber-400 bg-clip-text text-transparent"
                        : i === 1
                        ? "bg-gradient-to-r from-pink-300 to-violet-400 bg-clip-text text-transparent"
                        : "bg-gradient-to-r from-violet-300 to-cyan-400 bg-clip-text text-transparent"
                    }
                  >
                    {s.value}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {s.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
